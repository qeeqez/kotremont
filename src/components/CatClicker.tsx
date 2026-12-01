import {useEffect, useRef, useState} from "react";

export default function CatClicker() {
  const [clickCount, setClickCount] = useState(0);
  const [playAnimation, setPlayAnimation] = useState(false);
  const animationTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    if (playAnimation) return;
    const nextCount = clickCount + 1;
    if (nextCount >= 5) {
      setPlayAnimation(true);
      setClickCount(0);
      animationTimeout.current = setTimeout(() => setPlayAnimation(false), 800);
      return;
    }
    setClickCount(nextCount);
  };

  useEffect(() => {
    return () => {
      if (animationTimeout.current) clearTimeout(animationTimeout.current);
    };
  }, []);

  return (
    <button
      onClick={handleClick}
      aria-label={`Click the cat five times to celebrate. ${clickCount} of 5 clicks.`}
      className={`group w-64 h-48 cursor-pointer z-50 active:scale-110 transition-transform duration-200 ${playAnimation ? "animate-celebrate" : ""}`}
    >
      <CatIllustration />
    </button>
  );
}

function CatIllustration() {
  return (
    <svg viewBox="0 0 820 615">
      <g fill="var(--color-review-highlight)">
        <path d="M102 615 718 0v615H102Z" />
        <path d="M718 615 102 0v615h616Z" />
      </g>
      <path
        fill="none"
        stroke="var(--color-brand-navy)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="20"
        d="M181 518c-67-12-118-3-158 33m159-73c-55-33-74-37-150-31m163-12c-15-19-59-80-185-80m629 163c67-12 118-3 158 33m-159-73c55-33 74-37 150-31m-163-12c15-19 59-80 185-80"
      />
      <path
        fill="var(--color-brand-navy)"
        d="M239 466a9 9 0 1 1 17 0 9 9 0 0 1-17 0Zm-18 16a8 8 0 1 1 16 0 8 8 0 0 1-16 0Zm25 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0Zm339-28a8 8 0 1 0-16 0 8 8 0 0 0 16 0Zm19 16a9 9 0 1 0-17 0 9 9 0 0 0 17 0Zm-25 12a9 9 0 1 0-17 0 9 9 0 0 0 17 0Z"
      />
      <path
        fill="var(--color-cat-pink)"
        d="M426 502a16 16 0 1 0-32 0 16 16 0 0 0 32 0Z"
        className="hidden group-hover:block group-active:block"
      />
      <path
        fill="var(--color-brand-navy)"
        stroke="var(--color-brand-navy)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="8"
        d="M410 433s-4-1-13 2c-9 2-7 6-2 17 3 5 7 12 11 16 1 2 3 12-6 19 0 1-17 14-33 14-16 1-23-15-32-9s14 21 31 20c20-2 44-21 44-21s24 19 44 21c17 1 40-14 31-20s-16 10-32 9c-16 0-33-13-33-14-9-7-7-17-6-19 4-4 8-11 11-16 5-11 7-15-2-17-9-3-13-2-13-2"
      />
      <path fill="var(--color-primary-foreground)" d="M399 447c0-5 5-9 11-9s11 4 11 9-5 9-11 9-11-4-11-9Z" />
      <path fill="var(--color-brand-navy)" d="M238 398a49 49 0 1 1 98 0 49 49 0 0 1-98 0Z" />
      <path fill="var(--color-primary-foreground)" d="M284 378a16 16 0 1 1 32 0 16 16 0 0 1-32 0Z" />
      <path fill="var(--color-brand-navy)" d="M582 398a49 49 0 1 0-98 0 49 49 0 0 0 98 0Z" />
      <path fill="var(--color-primary-foreground)" d="M542 378a16 16 0 1 0-32 0 16 16 0 0 0 32 0Z" />
    </svg>
  );
}
