import { useEffect, useState } from "react";

export default function TypingShowcase({
  phrases = [],
  typingMs = 80,
  holdMs = 1500,
  deletingMs = 40,
}) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length) return;
    const current = phrases[phraseIndex % phrases.length];

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIndex < current.length) {
          setDisplayed(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        } else if (charIndex === current.length) {
          // hold full phrase briefly, then start deleting
          setTimeout(() => setDeleting(true), holdMs);
        }
      } else {
        if (charIndex > 0) {
          setDisplayed(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        } else {
          // phrase fully deleted → advance
          setDeleting(false);
          setPhraseIndex((i) => (i + 1) % phrases.length);
          setCharIndex(0);
        }
      }
    }, deleting ? deletingMs : typingMs);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, phraseIndex, phrases, typingMs, holdMs, deletingMs]);

  return (
    <div className="font-mono text-sm text-primary-400 sm:text-base">
      <span className="select-none text-primary-500/70">{"$ "}</span>
      <span aria-live="polite">{displayed || "\u00A0"}</span>
      <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-primary-400 align-middle animate-cursorBlink" />
    </div>
  );
}
