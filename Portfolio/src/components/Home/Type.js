// Type.js
import React, { useState, useEffect } from "react";

const Type = () => {
  const texts = [
  "Full Stack Developer",
  "React & MERN Stack Expert",
  "Frontend Magician ✨",
  "UI/UX Enthusiast",
  "Open Source Contributor",
  "Problem Solver 💡",
  "Tech Innovator",
  "Building Smart Projects",
  "Coding with Passion 💻",
  "Always Learning & Growing"
];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (index === texts.length) return; // end

    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1000); // wait before deleting
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts]);

  // Cursor blink
  useEffect(() => {
    const timeout2 = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(timeout2);
  }, []);

  return (
    <h2>
      {`${texts[index].substring(0, subIndex)}`}
      <span style={{ opacity: blink ? 1 : 0 }}>|</span>
    </h2>
  );
};

export default Type;
