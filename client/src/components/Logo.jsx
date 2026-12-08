import { BookOpen, Sparkles } from "lucide-react";

export default function Logo() {
  return (
    <a className="brand" href="#home" aria-label="StudyCircle home">
      <span className="brand-mark" aria-hidden="true">
        <BookOpen size={25} strokeWidth={2.4} />
        <span className="brand-sparkle">
          <Sparkles size={11} strokeWidth={2.5} />
        </span>
      </span>
      <span className="brand-wordmark">
        <strong>Study</strong>
        <strong>Circle<span>.</span></strong>
      </span>
    </a>
  );
}