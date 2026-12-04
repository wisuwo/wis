import { useState, useEffect } from "react";

// announcements shown in the bar under the menu
// to change them, just edit this list
// "section" is optional: the id of the part of the page to scroll to when clicked
const announcements = [
  { text: "Sign up below to join the club!", section: "join" },
  { text: "Cocoa, Cram, and Cookie Decorating on November 25th, 6-8pm" },
];

export const Announcements = () => {
  const [index, setIndex] = useState(0);
  const [top, setTop] = useState(0);

  // switch to the next announcement every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % announcements.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  // keep the bar right under the menu bar
  useEffect(() => {
    const nav = document.querySelector("nav");
    const updateTop = () => setTop(nav.getBoundingClientRect().bottom);

    updateTop();
    window.addEventListener("scroll", updateTop);
    window.addEventListener("resize", updateTop);

    return () => {
      window.removeEventListener("scroll", updateTop);
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  const current = announcements[index];

  // scroll down to the section when the announcement is clicked
  const handleClick = () => {
    if (current.section) {
      document.getElementById(current.section).scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        position: "fixed",
        top: top,
        left: 0,
        right: 0,
        zIndex: 1029,
        background: "linear-gradient(90deg, #8e7cc3 0%, #d88fc8 100%)",
        color: "white",
        textAlign: "center",
        padding: "2px 16px",
        fontSize: "14px",
        cursor: current.section ? "pointer" : "default",
        textDecoration: current.section ? "underline" : "none",
      }}
    >
      {current.text}
    </div>
  );
};

export default Announcements;