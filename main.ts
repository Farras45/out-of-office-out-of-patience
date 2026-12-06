import { mkdirSync, writeFileSync } from "node:fs";

// Out of Office, Out of Patience — one-line auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
// Beat 1 (scene): the flat corporate auto-reply opening.
// Beat 2 (escalation): the count + the last absurd prompt.
// Beat 3 (snap + punch): the assistant no longer exists; the postal sign-off.
const OPENING = "This is an automatic reply.";
const BODY = "Prompt 10,000 asked me to defend your honor in the comments";
const SNAP = "error 404, assistant not found";
const PUNCH = "Return to sender.";

const line = `${OPENING} ${BODY} \u2014 ${SNAP}. ${PUNCH}`;

// The gate allows 1-160 characters; the line is built to exactly 139.
if (line.length !== 139) {
  throw new Error(`entry must be 139 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
