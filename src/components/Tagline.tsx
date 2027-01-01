"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Tagline reveal: every word becomes legible as it crosses the middle band of
 * the viewport. One observer per word (there are a dozen) is cheap, avoids a
 * global scroll handler, and gives the reading order naturally. Once a word is
 * on it stays on — scrolling back up must not fade the sentence out again.
 */
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function Word({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia(REDUCED_QUERY).matches) {
      setOn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setOn(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: 0 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`tag-word ${on ? "is-on" : ""}`.trim()}>
      {children}{" "}
    </span>
  );
}

export default function Tagline({ lines }: { lines: string[] }) {
  return (
    <h2 className="mx-auto max-w-[22ch] text-center text-3xl font-extrabold leading-snug tracking-tight text-ink sm:text-4xl lg:text-5xl">
      {lines.map((line, index) => (
        <span key={index} className="block">
          {line.split(" ").map((word, wordIndex) => (
            <Word key={`${index}-${wordIndex}`}>{word}</Word>
          ))}
        </span>
      ))}
    </h2>
  );
}
