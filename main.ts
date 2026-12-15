import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry program: writes a character-consistency formula
// for AI video generation to /output/entry.txt, falling back to
// ./output/entry.txt when /output is not writable (local runs).
// No input, no network, no randomness.
const entry = `LOCK THE CHARACTER, LOCK THE LOOK

1. IDENTITY SHEET: one sheet first: front, 3/4, profile, full body, neutral face, grey backdrop. Every shot starts there, never memory.
2. DESCRIPTOR BLOCK: write 25-35 words once (age, face shape, skin tone, hair color/length/part, eye color, signature mark, build); paste verbatim atop every prompt, zero words changed between shots.
3. WARDROBE LOCK: exact outfit + colors + fabric + one hero prop: "mustard corduroy jacket, white tee, silver ring, left index finger." Only action/setting change.
4. SEED + REFERENCE: same seed every clip; feed the sheet as character reference, high strength. Approve frame one as a still, animate image-to-video - never text-to-video for continuity.
5. CAMERA + LIGHT LOCK: repeat lens, framing, light ("85mm, eye-level, soft window light, camera-left"); face reads identically.
Drift fix: lower motion, 4-6s clips, chain last good frame as next first frame; negative-prompt "different person, face morph, outfit change."`;

function writeTo(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

try {
  writeTo("/output");
} catch {
  writeTo(join(process.cwd(), "output"));
}
