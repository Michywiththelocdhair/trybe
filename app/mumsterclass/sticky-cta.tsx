"use client";

import { useEffect, useState } from "react";

/** Phone-only button. Appears once the sign-up form has scrolled off the top. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById("signup");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShow(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky" hidden={!show}>
      <a className="btn" href="#signup">
        Send me the free video
      </a>
    </div>
  );
}
