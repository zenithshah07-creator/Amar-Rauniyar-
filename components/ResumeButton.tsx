import { FileText } from "lucide-react";

import { site } from "@/content/site";
import { resumeExists } from "@/lib/files";

type ResumeButtonProps = {
  variant?: "outline" | "primary" | "dark";
  className?: string;
};

/**
 * Downloads public/resume.pdf. While that file does not exist the button
 * reads "Résumé coming soon" instead of linking to a missing file.
 */
export default function ResumeButton({
  variant = "outline",
  className = "",
}: ResumeButtonProps) {
  if (!resumeExists) {
    return (
      <span
        className={`btn btn-outline cursor-not-allowed opacity-70 ${className}`}
        aria-disabled="true"
        title="Add public/resume.pdf, then rebuild the site to enable this download."
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        Résumé coming soon
      </span>
    );
  }

  return (
    <a
      href={site.resumePath}
      download
      className={`btn btn-${variant} ${className}`}
    >
      <FileText className="h-4 w-4" aria-hidden="true" />
      Download résumé
    </a>
  );
}
