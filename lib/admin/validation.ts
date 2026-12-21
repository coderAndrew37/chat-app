import { z } from "zod";

/**
 * Matches the reference format LipwaHub writes to public.orders:
 *   ord_ + 16 random bytes encoded as base64url → typically 26 chars.
 * We accept 20–40 after the prefix to be tolerant.
 */
export const referenceSchema = z.string().regex(/^ord_[A-Za-z0-9_-]{20,40}$/);
