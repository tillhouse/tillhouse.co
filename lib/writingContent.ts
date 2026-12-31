import fs from "fs";
import path from "path";

/** A listed post without its file fails the build, rather than publishing empty. */
export function getPostContent(slug: string): string {
  return fs.readFileSync(path.join(process.cwd(), "content", "writing", `${slug}.md`), "utf8");
}
