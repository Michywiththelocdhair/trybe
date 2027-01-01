"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  ["Right, I need to book the dentist,", "Today", "Book dentist. Reminder set for 9am."],
  ["pay the performance club fees", "Fri", "Performance club fees due. Pay link saved."],
  ["and book swimming lessons.", "Swimming", "Lesson times shortlisted. Pick one by Friday."],
  ["Oh, and is it non-uniform on Friday?", "Non-uniform", "Friday. Reminder set for Thursday night."],
  ["And do they break up at 12.30 or 1.30?", "Break up", "1.30pm Friday. Pick-up moved in your diary."],
] as const;

const BARS = [
  10, 18, 28, 14, 34, 22, 12, 26, 36, 20, 10, 24, 32, 16, 28, 12, 20, 34, 24, 14, 30, 18, 26, 12,
];

const DONE = LINES.length;

/** Example voice note. Pressing play fills in the sorted week line by line. */
export function VoiceNote() {
  const [step, setStep] = useState<number>(DONE);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => () => clearInterval(timer.current), []);

  function play() {
    clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let next = 0;
    setStep(0);
    timer.current = setInterval(() => {
      next += 1;
      setStep(next);
      if (next >= DONE) clearInterval(timer.current);
    }, 1100);
  }

  return (
    <>
      <div className="b wide">
        <div className="vn">
          <button type="button" onClick={play} aria-label="Play the example voice note">
            <svg width="19" height="21" viewBox="0 0 14 16" aria-hidden="true">
              <path d="M1 1l12 7-12 7z" fill="#2C1A17" />
            </svg>
          </button>
          <div id="bars" aria-hidden="true">
            {BARS.map((height, i) => (
              <i
                key={i}
                style={{
                  height,
                  background: i / BARS.length < step / DONE ? "#CFB2F7" : "#7B584F",
                }}
              />
            ))}
          </div>
          <span>0:30</span>
        </div>
        <p id="said">
          {LINES.map(([said], i) => (
            <span key={said} style={{ opacity: i <= step ? 1 : 0.35 }}>
              {said}{" "}
            </span>
          ))}
        </p>
      </div>
      <p className="b">And this comes back:</p>
      <div className="b white wide">
        <p className="big wk">Your week, sorted</p>
        {LINES.map(([, day, task], i) => (
          <div
            key={day}
            className="wr"
            style={i < step ? undefined : { opacity: 0, transform: "translateX(-14px)" }}
          >
            <b>{day}</b>
            <span>{task}</span>
          </div>
        ))}
      </div>
    </>
  );
}
