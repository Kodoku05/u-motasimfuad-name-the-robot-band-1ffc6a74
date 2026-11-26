import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
const entry = "Some Assembly Required — hit single 'One Screw Left Over'; the drummer rattles in perfect time.";
writeFileSync("/output/entry.txt", entry, "utf8");
