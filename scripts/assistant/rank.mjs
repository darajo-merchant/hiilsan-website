import { rank } from "../../src/lib/ask-engine.ts";
import { assistant } from "../../src/content/assistant.ts";
for (const q of process.argv.slice(2)) console.log(q, JSON.stringify(rank(q, [assistant.en.topics, assistant.so.topics]).slice(0, 4)));
