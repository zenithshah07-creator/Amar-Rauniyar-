import { existsSync } from "node:fs";
import path from "node:path";

import { site } from "@/content/site";

/**
 * Resolved once at build time so the résumé link never points at a missing
 * file. Add public/resume.pdf and rebuild to activate the download.
 */
export const resumeExists = existsSync(
  path.join(process.cwd(), "public", site.resumePath.replace(/^\//, "")),
);
