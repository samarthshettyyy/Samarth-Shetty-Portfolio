import fs from "node:fs";
import path from "node:path";
export const publicFile = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));
