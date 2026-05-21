import { useEffect, useState } from "react";

interface TypingHeadingProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  delay?: number;
}

export default function TypingHeading({
  strings,
  typeSpeed = 80,
  backSpeed = 40,
  delay = 2000
}: TypingHeadingProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!strings || strings.length === 0) return;

    let timer: NodeJS.Timeout;
    const currentFullWord = strings[currentIndex];

    if (isDeleting) {
      // Deleting active characters
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, backSpeed);
    } else {
      // Typing next character
      timer = setTimeout(() => {
        setCurrentText(currentFullWord.slice(0, currentText.length + 1));
      }, typeSpeed);
    }

    // Handle state boundaries
    if (!isDeleting && currentText === currentFullWord) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, delay);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % strings.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentIndex, strings, typeSpeed, backSpeed, delay]);

  return (
    <span className="inline-block text-sky-600 dark:text-sky-400 font-bold">
      {currentText || "\u00A0"}
      <span className="ml-0.5 inline-block w-[3px] bg-sky-600 dark:bg-sky-400 animate-blink">|</span>
    </span>
  );
}
