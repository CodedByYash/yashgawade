import { Icon } from "@/components/icon";

/** Downloads the one-page resume PDF from /public. */
export function ResumeButton() {
  return (
    <a
      href="/Yash_Gawade_Resume.pdf"
      download="Yash_Gawade_Resume.pdf"
      className="flex h-[43px] items-center gap-2 border border-dashed border-social-line bg-social-bg px-4 font-mono text-xs font-medium text-social-icon transition-colors duration-500 hover:text-foreground"
    >
      <Icon name="hugeicons:download-04" size={18} />
      Resume
    </a>
  );
}
