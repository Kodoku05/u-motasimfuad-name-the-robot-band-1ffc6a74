import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
const bandName = "Some Assembly Required";
const entry = [bandName, "hit single 'One Screw Left Over'; the drummer rattles in perfect time."].join(" — ");
writeFileSync("/output/entry.txt", entry, "utf8");
