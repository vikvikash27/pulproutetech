import { useEffect, useState } from "react";

export default function TypingShowcase({
  phrases = [],
  typingMs = 45,
  holdMs = 1400,
  deletingMs = 25,
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    if (!phrases.length) return;
    const phrase = phrases[phraseIdx % phrases.length];

    let timeout;
    if (phase === "typing") {
      if (text.length < phrase.length) {
        timeout = setTimeout(
          () => setText(phrase.slice(0, text.length + 1)),
          typingMs
        );
      } else {
        timeout = setTimeout(() => setPhase("hold"), 0);
      }
    } else if (phase === "hold") {
      timeout = setTimeout(() => setPhase("deleting"), holdMs);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(
          () => setText(phrase.slice(0, text.length - 1)),
          deletingMs
        );
      } else {
        setPhase("typing");
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [text, phase, phraseIdx, phrases, typingMs, holdMs, deletingMs]);

  return (
    <div className="font-mono text-sm text-primary-700 sm:text-base">
      <span className="select-none text-accent">{"$ "}</span>
      <span aria-live="polite">{text || "\u00A0"}</span>
      <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-primary-500 align-middle animate-cursorBlink" />
    </div>
  );
}
