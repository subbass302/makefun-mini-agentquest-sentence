// Entry for "One Sentence to Grow AgentQuest" (make.fun Mini).
// Writes one sentence (233 chars) to /output/entry.txt: the seven-ring badge.
import { mkdirSync, writeFileSync } from "node:fs";

const RING_CHAIN_IDEA = `Let each daily check-in add a visible ring to the badge on your profile, minting that badge only when the seventh ring lands, so coming back tomorrow is how you finish a mint and an unfinished ring is a reason not to break the chain.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RING_CHAIN_IDEA, "utf8");
