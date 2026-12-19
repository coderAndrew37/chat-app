import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const OUT_ROOT = path.join(process.cwd(), "storage-upload", "products");
fs.mkdirSync(OUT_ROOT, { recursive: true });

// ---------- ASCII sanitizer for PDF Helvetica ----------
function ascii(str) {
  return String(str)
    .replace(/[—–]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/•/g, "*")
    .replace(/[^\x20-\x7E\n\r\t]/g, "");
}

// ---------- CRC32 + Minimal ZIP writer ----------
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++)
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function makeZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf8");
    const raw = Buffer.isBuffer(data) ? data : Buffer.from(data, "utf8");
    const compressed = zlib.deflateRawSync(raw, { level: 6 });
    const crc = crc32(raw);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);

    localParts.push(local, nameBuf, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);

    centralParts.push(central, nameBuf);
    offset += local.length + nameBuf.length + compressed.length;
  }

  const centralSize = centralParts.reduce((s, b) => s + b.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralSize, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, ...centralParts, eocd]);
}

// ---------- Multi-page Valid PDF builder ----------
function wrapLine(text, maxChars = 88) {
  const words = ascii(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars) {
      if (cur) lines.push(cur);
      cur = w;
    } else {
      cur = cur ? `${cur} ${w}` : w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function makePdf(docTitle, subtitle, sections) {
  // Split into pages of ~42 lines each
  const rawLines = [];
  rawLines.push({ text: ascii(docTitle), size: 18, bold: true, gapAfter: 6 });
  if (subtitle)
    rawLines.push({ text: ascii(subtitle), size: 10.5, gapAfter: 14 });

  for (const sec of sections) {
    if (sec.heading) {
      rawLines.push({
        text: ascii(sec.heading),
        size: 13,
        bold: true,
        gapAfter: 4,
        gapBefore: 8,
      });
    }
    for (const p of sec.paragraphs ?? []) {
      for (const line of wrapLine(p, 90)) {
        rawLines.push({ text: line, size: 10.5, gapAfter: 2 });
      }
      rawLines.push({ text: "", size: 10, gapAfter: 4 });
    }
    for (const item of sec.bullets ?? []) {
      const wrapped = wrapLine("- " + item, 88);
      wrapped.forEach((line, idx) => {
        rawLines.push({
          text: idx === 0 ? line : "  " + line,
          size: 10.5,
          gapAfter: 2,
        });
      });
    }
    rawLines.push({ text: "", size: 10, gapAfter: 6 });
  }

  const PAGES = [];
  let curPage = [];
  let y = 760;
  for (const line of rawLines) {
    const step = line.size + line.gapAfter + (line.gapBefore ?? 0);
    if (y - step < 50 && curPage.length > 0) {
      PAGES.push(curPage);
      curPage = [];
      y = 760;
    }
    if (line.gapBefore) y -= line.gapBefore;
    if (line.text !== "") {
      curPage.push({ ...line, y });
    }
    y -= line.size + line.gapAfter;
  }
  if (curPage.length) PAGES.push(curPage);

  const esc = (s) =>
    s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  const contentStreams = PAGES.map((page) => {
    const ops = ["BT"];
    for (const l of page) {
      ops.push(`/F${l.bold ? "2" : "1"} ${l.size} Tf`);
      ops.push(`50 ${l.y.toFixed(1)} Td`);
      ops.push(`(${esc(l.text)}) Tj`);
    }
    ops.push("ET");
    return ops.join("\n");
  });

  // Objects:
  // 1: Catalog
  // 2: Pages
  // 3: Font Regular (Helvetica)
  // 4: Font Bold (Helvetica-Bold)
  // 5..: Page + Content pairs
  const objects = [];
  const pageObjIds = [];
  const firstPageObjId = 5;
  PAGES.forEach((_, idx) => pageObjIds.push(firstPageObjId + idx * 2));

  objects.push(`<< /Type /Catalog /Pages 2 0 R >>`);
  objects.push(
    `<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${PAGES.length} >>`,
  );
  objects.push(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`);
  objects.push(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>`);

  contentStreams.forEach((stream, idx) => {
    const contentObjId = firstPageObjId + idx * 2 + 1;
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjId} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> >>`,
    );
    objects.push(
      `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
    );
  });

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xrefStart = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return Buffer.from(pdf, "utf8");
}

// ============================================================================
// 1. CHATTING WITH FOREIGNERS (KES 200)
// ============================================================================
const chattingPdf = makePdf(
  "VelloEarn — Chatting with Foreigners: Access Guide",
  "Track: Chatting with Foreigners | One-time unlock: KES 200 | lipwahub.site",
  [
    {
      heading: "1. Getting Started",
      paragraphs: [
        "Welcome to VelloEarn. This pack contains your onboarding guide, starter reply scripts, and a payout log so you can start chatting from your phone immediately.",
        "All chats happen inside the web platform using your account credentials. No separate app download is required — a modern mobile browser (Chrome, Safari, Firefox) works best.",
      ],
      bullets: [
        "Open the platform URL on your phone browser.",
        "Sign in with the account details provided in your onboarding email/portal.",
        "Keep your profile friendly, polite, and consistent.",
      ],
    },
    {
      heading: "2. How Qualifying Chats Work",
      paragraphs: [
        "Foreigners on the platform post conversation tasks with topics (daily life, travel, culture, hobbies) and pay rates per message or per hourly block. You select an online task, read the brief, and reply naturally.",
        "Focus on quality and consistency: answer the topic asked, ask polite follow-up questions, and avoid spam or copy-pasting the same line to every user.",
      ],
      bullets: [
        "Check each task brief before replying.",
        "Respond within the expected time window (usually 2-5 minutes).",
        "Keep conversations respectful and safe at all times.",
      ],
    },
    {
      heading: "3. Rules & Safety",
      bullets: [
        "Never ask for passwords, M-Pesa PINs, OTP codes, or bank details.",
        "Never move conversations off the platform or share external payment links.",
        "No abuse, harassment, adult content, or hate speech.",
        "Do not create multiple accounts.",
      ],
    },
    {
      heading: "4. Withdrawing to M-Pesa",
      paragraphs: [
        "Approved chats add to your available balance. Once you reach the minimum withdrawal threshold, go to the Wallet / Withdraw tab, enter your M-Pesa phone number, and submit the request.",
        "Track your sessions and payouts using the included Payout_Tracker.csv file.",
      ],
    },
  ],
);

const chattingScripts = `VELLOEARN - CHATTING WITH FOREIGNERS: STARTER REPLY SCRIPTS
================================================================
Tip: Personalise the bracketed [topic] parts. Never copy-paste to multiple people in a row.

1. WARM OPENERS
- "Hi [Name]! I saw your profile mentioned [topic] - that caught my attention. How has your day been so far?"
- "Hello [Name]! Always nice to meet someone from [country]. What do you enjoy most about living there?"

2. TRAVEL & CULTURE
- "I have always wanted to learn more about [country/city]. What is one local spot visitors usually miss?"
- "Which season is best to visit where you are, and what local dish should I try first?"

3. DAILY LIFE & HOBBIES
- "Sounds like a relaxed day! Are you more of a morning person or a night owl?"
- "What's a hobby you picked up recently that you really enjoy?"

4. WHEN SOMEONE ASKS FOR LANGUAGE PRACTICE
- "Happy to chat and help with your English! Tell me about your day in English and I'll reply naturally."

5. SAFETY & BOUNDARY REMINDERS (if asked for off-platform contact or money)
- "I prefer keeping our chat right here on the platform where it's safe and monitored. Happy to keep talking here!"

6. CLOSING A GOOD CONVERSATION
- "This was a lovely chat, [Name]! Hope the rest of your week goes great."
`;

const chattingTopics = `VELLOEARN - QUICK TOPIC CHEATSHEET
====================================
If conversation slows down, rotate to one of these:
- Local food & recipes
- Best trip they have taken
- Music and movies they grew up with
- Work-life balance in their country
- Pets and gardening
- Weekend plans
- Books or podcasts
- Weather and seasons
`;

const chattingTracker = `date,name,country,task_brief,messages_sent,est_usd,est_kes,status,withdrawal_ref
2026-12-19,Example User,USA,Daily life & travel chatting,24,2.88,374,approved,
`;

fs.writeFileSync(
  path.join(OUT_ROOT, "chatting-with-foreigners.pdf"),
  chattingPdf,
);
fs.writeFileSync(
  path.join(OUT_ROOT, "chatting-with-foreigners.zip"),
  makeZip([
    { name: "Access_Guide.pdf", data: chattingPdf },
    { name: "Starter_Reply_Scripts.txt", data: chattingScripts },
    { name: "Conversation_Topics_Cheatsheet.txt", data: chattingTopics },
    { name: "Payout_Tracker.csv", data: chattingTracker },
  ]),
);

// ============================================================================
// 2. DATA LABELLING (KES 150)
// ============================================================================
const labellingPdf = makePdf(
  "VelloEarn — Data Labelling: Access Guide",
  "Track: Data Labelling | One-time unlock: KES 150 | lipwahub.site",
  [
    {
      heading: "1. Overview",
      paragraphs: [
        "Data Labelling tasks train AI systems by tagging images, text, audio snippets, and short customer messages. Tasks are broken into small batches so you can complete them on a smartphone in 10-30 minute sessions.",
      ],
    },
    {
      heading: "2. How to Complete Tasks Accurately",
      bullets: [
        "Read the task instruction line before starting a batch.",
        "Pick the single best label unless the task explicitly says multi-select.",
        "Skip blurry, duplicate, or unreadable items as instructed.",
        "Follow spelling/capitalisation rules shown in the label list.",
        "Never guess randomly — accuracy rates above 90% keep your queue active.",
      ],
    },
    {
      heading: "3. Quality Checklist",
      paragraphs: [
        "Use the included Labelling_Quality_Checklist.txt before submitting each batch. Most rejected tasks happen because the labeler rushed through blurry images or chose two conflicting labels.",
      ],
    },
    {
      heading: "4. Withdrawals",
      paragraphs: [
        "Once a batch is reviewed and approved, earnings become available for M-Pesa withdrawal. Track your batches in the Sample_Batches_Reference.csv or your own copy.",
      ],
    },
  ],
);

const labellingChecklist = `VELLOEARN - DATA LABELLING QUALITY CHECKLIST
============================================
Before submitting every batch:
[ ] Did I read the instruction for this specific batch?
[ ] Did I skip blurry / duplicate / empty items?
[ ] Is every item labelled with a valid label from the list?
[ ] Did I avoid random guessing on unclear items?
[ ] Are text labels free of typos?
[ ] Did I stay within the time limit so the batch doesn't expire?
`;

const labellingCsv = `task_id,kind,title,batch_size,rate_usd,expected_action
LAB-2101,Image,Categorise product photos,25,0.08,Pick one main category; skip blurry
LAB-2102,Text,Sentiment labelling,40,0.06,Positive/Neutral/Negative based on overall tone
LAB-2103,Text,Intent tagging,30,0.07,Billing/Account Access/Shipping/Other
LAB-2104,Audio,Short voice clip check,20,0.10,Mark language & audio quality
LAB-2105,Image,Receipt field bounding,15,0.12,Box only the final total
LAB-2106,Text,Spam vs legit,50,0.08,Mark spam if money/link in opener
LAB-2107,Image,Safety check,10,0.15,Flag or escalate unsafe images
LAB-2108,Text,Name & entity tagging,25,0.09,Tag brand/location/person only
`;

fs.writeFileSync(
  path.join(OUT_ROOT, "data-labelling-account.pdf"),
  labellingPdf,
);
fs.writeFileSync(
  path.join(OUT_ROOT, "data-labelling-account.zip"),
  makeZip([
    { name: "Access_Guide.pdf", data: labellingPdf },
    { name: "Labelling_Quality_Checklist.txt", data: labellingChecklist },
    { name: "Sample_Batches_Reference.csv", data: labellingCsv },
  ]),
);

// ============================================================================
// 3. CHAT MODERATION (KES 250)
// ============================================================================
const moderationPdf = makePdf(
  "VelloEarn — Chat Moderation: Access Guide & Rulebook",
  "Track: Chat Moderation | One-time unlock: KES 250 | lipwahub.site",
  [
    {
      heading: "1. Role of a Chat Moderator",
      paragraphs: [
        "Moderators review flagged conversations, decide whether a message violates platform rules, and apply the correct action (warn, remove message, suspend, or escalate). Because this track protects users and platform safety, it carries the highest pay tier.",
      ],
    },
    {
      heading: "2. Severity Levels",
      bullets: [
        "LOW: Minor policy reminders, polite request to keep chats on-platform.",
        "MEDIUM: Spam links, impersonation, off-platform payment requests, repeated copy-paste bait.",
        "HIGH: Threats, harassment, explicit content, hate speech, M-Pesa PIN/OTP scams.",
      ],
    },
    {
      heading: "3. Standard Actions",
      bullets: [
        "Low: Send standard reminder; no strike unless repeated.",
        "Medium: Remove message + warning strike.",
        "High: Remove message + suspend account + escalate to Trust & Safety.",
        "Always write a short 1-line reason when escalating.",
      ],
    },
    {
      heading: "4. Integrity Rules",
      paragraphs: [
        "Never share case text outside the moderation dashboard. Apply rules consistently regardless of who the sender is. Follow the included Escalation_Matrix.csv for quick decisions.",
      ],
    },
  ],
);

const moderationRulebook = `VELLOEARN - MODERATION RULEBOOK (QUICK REFERENCE)
==================================================

CATEGORY: SPAM & LINKS
- External crypto/investment links, "double your money" messages -> Remove + Warn (High if repeated).

CATEGORY: OFF-PLATFORM REQUESTS
- Asking to move to WhatsApp / Telegram / email or pay outside -> Flag + Remind both users (Medium).

CATEGORY: IMPERSONATION / STAFF SCAMS
- Claiming to be VelloEarn admin/support asking for PIN/OTP -> Ban sender + Escalate immediately (High).

CATEGORY: HARASSMENT & THREATS
- Insults, threats to find/harm someone -> Delete message + Suspend sender + Escalate (High).

CATEGORY: EXPLICIT CONTENT
- Nudity requests or adult links -> Remove + Strike/Suspend (High).

CATEGORY: HATE SPEECH
- Derogatory remarks based on nationality, tribe, religion, gender -> Remove + Suspend + Escalate (High).

CATEGORY: ROMANCE BAIT / MASS COPY-PASTE
- Same love/gift-card script sent to multiple profiles -> Warn (Low/Medium; escalate if repeated).

CATEGORY: POLICY CHECK / MINOR
- Polite request for contact details without scam intent -> Standard reminder (Low).
`;

const moderationCsv = `case_prefix,category,severity,default_action,escalate
MOD-48,Spam & Links,Medium,Remove message + warn sender,No
MOD-48,Off-platform request,Medium,Flag message + remind both users,No
MOD-48,Impersonation / Staff scam,High,Ban sender + alert trust & safety,Yes
MOD-48,Harassment,High,Delete message + suspend sender,Yes
MOD-48,Explicit content,High,Remove message + strike/suspend,Yes
MOD-48,Hate speech,High,Remove message + suspend sender,Yes
MOD-48,Romance bait,Low,Warn sender,No
MOD-48,Policy check,Low,Send standard reminder,No
`;

fs.writeFileSync(
  path.join(OUT_ROOT, "chat-moderation-account.pdf"),
  moderationPdf,
);
fs.writeFileSync(
  path.join(OUT_ROOT, "chat-moderation-account.zip"),
  makeZip([
    { name: "Access_Guide.pdf", data: moderationPdf },
    { name: "Moderation_Rulebook.txt", data: moderationRulebook },
    { name: "Escalation_Matrix.csv", data: moderationCsv },
  ]),
);

// ============================================================================
// 4. SURVEYS (KES 100)
// ============================================================================
const surveysPdf = makePdf(
  "VelloEarn — Paid Surveys: Access Guide",
  "Track: Paid Surveys | One-time unlock: KES 100 | lipwahub.site",
  [
    {
      heading: "1. How Paid Surveys Work",
      paragraphs: [
        "Brands and research panels pay for short consumer opinions. Surveys usually take 3-6 minutes and ask about mobile money, shopping habits, entertainment, telecom bundles, or remote work.",
      ],
    },
    {
      heading: "2. Getting Approved More Often",
      bullets: [
        "Complete your profile honestly and fully (age range, region, occupation, interests).",
        "Answer consistently — contradictory answers get screened out.",
        "Do not rush through attention-check questions.",
        "Only take surveys that match your real profile; honest answers protect your account.",
      ],
    },
    {
      heading: "3. Daily Routine",
      bullets: [
        "Check the survey queue once in the morning and once in the evening.",
        "Prioritise surveys with fewer spots left so you don't miss them.",
        "Log completed surveys and rewards in Survey_Log_Tracker.csv.",
      ],
    },
    {
      heading: "4. Withdrawals",
      paragraphs: [
        "Approved survey rewards are added to your balance. Request M-Pesa withdrawal once you reach the threshold.",
      ],
    },
  ],
);

const surveysChecklist = `VELLOEARN - SURVEY PROFILE SETUP CHECKLIST
===========================================
[ ] Complete all profile fields (age, county/city, employment, interests).
[ ] Verify your M-Pesa number is correct before requesting payout.
[ ] Turn off VPN while taking surveys (panels flag inconsistent locations).
[ ] Keep answers consistent with your profile.
[ ] Read attention-check questions carefully.
[ ] Take surveys in a quiet place so you don't time out.
`;

const surveysTracker = `date,survey_id,topic,minutes,reward_kes,status,withdrawal_ref
2026-12-19,SUR-9021,Mobile money habits in Kenya,3,80,approved,
`;

fs.writeFileSync(path.join(OUT_ROOT, "surveys-account.pdf"), surveysPdf);
fs.writeFileSync(
  path.join(OUT_ROOT, "surveys-account.zip"),
  makeZip([
    { name: "Access_Guide.pdf", data: surveysPdf },
    { name: "Profile_Setup_Checklist.txt", data: surveysChecklist },
    { name: "Survey_Log_Tracker.csv", data: surveysTracker },
  ]),
);

console.log("Created 4 VelloEarn track bundles + PDFs in:", OUT_ROOT);
for (const f of fs.readdirSync(OUT_ROOT).sort()) {
  const stat = fs.statSync(path.join(OUT_ROOT, f));
  console.log(` - ${f} (${(stat.size / 1024).toFixed(1)} KB)`);
}
