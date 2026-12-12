import React, { useEffect, useMemo, useRef, useState } from "react";
import "./sorry.css";

const DEFAULT_MESSAGES = [
  "please okasari purthi ga vinu",
  "Your second message will go here.",
  "Your third message will go here.",
  "Your fourth message will go here.",
  "Your fifth message will go here.",
];

const PEOPLE = [
  { x: "2%", y: "4%", size: "120px", delay: "0s" },
  { x: "80%", y: "2%", size: "112px", delay: "-.7s" },
  { x: "-1%", y: "38%", size: "130px", delay: "-1.4s" },
  { x: "84%", y: "36%", size: "124px", delay: "-2s" },
  { x: "2%", y: "68%", size: "118px", delay: "-.3s" },
  { x: "79%", y: "67%", size: "126px", delay: "-1s" },
  { x: "40%", y: "-3%", size: "98px", delay: "-1.7s", deskOnly: true },
  { x: "42%", y: "80%", size: "104px", delay: "-.2s", deskOnly: true },
];

function SorryBoy({ personIndex, reducedMotion }) {
  const duration = `${2.2 + (personIndex % 4) * 0.2}s`;

  return (
    <svg className="sorry-boy" viewBox="0 0 120 176" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="168" rx="40" ry="5" fill="#cfdbe3" />

      <path
        stroke="#4a5a6e"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M46 100L44 130L42 158"
      >
        {!reducedMotion && (
          <animate
            attributeName="d"
            dur={duration}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;.5;1"
            keySplines=".45 0 .55 1;.45 0 .55 1"
            values="M46 100L44 130L42 158;M46 136L18 128L40 158;M46 100L44 130L42 158"
          />
        )}
      </path>

      <path
        stroke="#4a5a6e"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M74 100L76 130L78 158"
      >
        {!reducedMotion && (
          <animate
            attributeName="d"
            dur={duration}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;.5;1"
            keySplines=".45 0 .55 1;.45 0 .55 1"
            values="M74 100L76 130L78 158;M74 136L102 128L80 158;M74 100L76 130L78 158"
          />
        )}
      </path>

      <ellipse cx="40" cy="162" rx="11" ry="5" fill="#2f3b4a" />
      <ellipse cx="80" cy="162" rx="11" ry="5" fill="#2f3b4a" />

      <g>
        {!reducedMotion && (
          <animateTransform
            attributeName="transform"
            type="translate"
            dur={duration}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;.5;1"
            keySplines=".45 0 .55 1;.45 0 .55 1"
            values="0 0;0 36;0 0"
          />
        )}

        <rect x="36" y="52" width="48" height="52" rx="18" fill="#7fa3bd" />
        <path d="M44 62Q62 80 78 36" stroke="#7fa3bd" strokeWidth="9" strokeLinecap="round" />
        <path d="M76 62Q58 80 42 36" stroke="#7fa3bd" strokeWidth="9" strokeLinecap="round" />
        <circle cx="60" cy="31" r="18" fill="#f3d3bb" />
        <path d="M42 27c3-16 33-17 37 0" stroke="#2c333b" strokeWidth="8" strokeLinecap="round" />
        <path d="M49 24l8 -3M63 21l8 3" stroke="#2c333b" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M50 32q3.5 3.5 7 0M63 32q3.5 3.5 7 0" stroke="#2c333b" strokeWidth="2" strokeLinecap="round" />
        <circle cx="48" cy="39" r="3.5" fill="#f0a39a" opacity=".55" />
        <circle cx="72" cy="39" r="3.5" fill="#f0a39a" opacity=".55" />
        <path d="M54 44q6 -4 12 0" stroke="#9a5a52" strokeWidth="2" strokeLinecap="round" />
        <path className="tear" d="M50 36c-2.5 3.5 -2.5 6 0 6s2.5-2.5 0-6z" fill="#8fd0f0" />
        <path className="tear" d="M70 36c-2.5 3.5 -2.5 6 0 6s2.5-2.5 0-6z" fill="#8fd0f0" />
        <circle cx="42" cy="35" r="5.5" fill="#f3d3bb" stroke="#d9b49a" strokeWidth="1.2" />
        <circle cx="78" cy="35" r="5.5" fill="#f3d3bb" stroke="#d9b49a" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

function createSparkles() {
  // Small praying / pleading hands drift through the background.
  const glyphs = ["🙏", "🤌", "🥺 ", "🤌", "🥺 ", "🙏"];

  return Array.from({ length: 14 }, (_, index) => ({
    id: index,
    glyph: glyphs[index % glyphs.length],
    style: {
      "--x": `${(Math.random() * 96).toFixed(1)}%`,
      "--s": `${(12 + Math.random() * 7).toFixed(0)}px`,
      "--t": `${(9 + Math.random() * 9).toFixed(1)}s`,
      "--d": `${(-Math.random() * 14).toFixed(1)}s`,
      "--w": `${(Math.random() * 80 - 40).toFixed(0)}px`,
      "--y": `${(10 + Math.random() * 80).toFixed(0)}%`,
    },
  }));
}

/**
 * A responsive apology page with animated characters, message navigation,
 * and a forgiveness button.
 *
 * Props:
 * - messages: array of message strings to display
 * - kicker: short heading displayed above the message
 */
export default function SorryPage({
  messages = DEFAULT_MESSAGES,
  kicker = "kshaminchu 🙏",
}) {
  const safeMessages = Array.isArray(messages) && messages.length > 0 ? messages : DEFAULT_MESSAGES;
  const [messageIndex, setMessageIndex] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const [thanks, setThanks] = useState("");
  const [bursts, setBursts] = useState([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const transitionTimer = useRef(null);
  const burstTimers = useRef(new Set());
  const nextBurstId = useRef(0);
  const sparkles = useMemo(() => createSparkles(), []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener?.("change", updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener?.("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    const timers = burstTimers.current;

    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  useEffect(() => {
    if (messageIndex >= safeMessages.length) {
      setMessageIndex(0);
    }
  }, [messageIndex, safeMessages.length]);

  const goToNextMessage = () => {
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);

    setIsLeaving(true);
    transitionTimer.current = window.setTimeout(() => {
      setMessageIndex((current) => (current === safeMessages.length - 1 ? 0 : current + 1));
      setIsLeaving(false);
      transitionTimer.current = null;
    }, 180);
  };

  const handleForgive = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const emojis = ["🙏", "🤌", "🌼", "😊"];
    const newBursts = Array.from({ length: 16 }, (_, index) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 70 + Math.random() * 140;

      return {
        id: nextBurstId.current++,
        emoji: emojis[index % emojis.length],
        style: {
          left: `${centerX}px`,
          top: `${centerY}px`,
          "--dx": `${Math.cos(angle) * distance}px`,
          "--dy": `${Math.sin(angle) * distance - 40}px`,
        },
      };
    });

    setBursts((current) => [...current, ...newBursts]);
    const burstIds = new Set(newBursts.map((burst) => burst.id));
    const timer = window.setTimeout(() => {
      setBursts((current) => current.filter((burst) => !burstIds.has(burst.id)));
      burstTimers.current.delete(timer);
    }, 1400);
    burstTimers.current.add(timer);
    setThanks("Thank you for giving me another chance 🙏");
  };

  return (
    <div className="sorry-page">
      <div className="sorry-field" aria-hidden="true">
        <span style={{ "--x": "22%", "--y": "8%", "--s": "4.2rem", "--r": "-12deg" }}>sorry</span>
        <span style={{ "--x": "56%", "--y": "5%", "--s": "3.2rem", "--r": "8deg" }}>sorry</span>
        <span style={{ "--x": "16%", "--y": "30%", "--s": "5rem", "--r": "6deg" }}>sorry</span>
        <span style={{ "--x": "64%", "--y": "24%", "--s": "4rem", "--r": "-8deg" }}>sorry</span>
        <span style={{ "--x": "8%", "--y": "54%", "--s": "3rem", "--r": "-14deg" }}>sorry</span>
        <span style={{ "--x": "70%", "--y": "50%", "--s": "4.8rem", "--r": "10deg" }}>sorry</span>
        <span style={{ "--x": "26%", "--y": "72%", "--s": "4.2rem", "--r": "-6deg" }}>sorry</span>
        <span style={{ "--x": "58%", "--y": "76%", "--s": "3.4rem", "--r": "14deg" }}>sorry</span>
      </div>

      <div className="sparks" aria-hidden="true">
        {sparkles.map((sparkle) => (
          <i key={sparkle.id} style={sparkle.style}>{sparkle.glyph}</i>
        ))}
      </div>

      <div className="crowd" aria-hidden="true">
        {PEOPLE.map((person, index) => (
          <div
            className={`person${person.deskOnly ? " desk-only" : ""}`}
            key={index}
            style={{
              "--x": person.x,
              "--y": person.y,
              "--s": person.size,
              "--d": person.delay,
            }}
          >
            <SorryBoy personIndex={index} reducedMotion={reducedMotion} />
          </div>
        ))}
      </div>

      <main className="sorry-stage">
        <section className="sorry-card" aria-labelledby="sorry-kicker">
          <p className="sorry-face" aria-hidden="true">🥺🙏</p>
          <p className="sorry-kicker" id="sorry-kicker">{kicker}</p>
          <p className={`sorry-message${isLeaving ? " is-leaving" : ""}`} aria-live="polite">
            {safeMessages[messageIndex]}
          </p>

          <div className="sorry-footer">
            <div className="progress">
              <div className="dots" aria-hidden="true">
                {safeMessages.map((message, index) => (
                  <span className={index === messageIndex ? "is-on" : ""} key={index} />
                ))}
              </div>
              <p className="count">{messageIndex + 1} of {safeMessages.length}</p>
            </div>

            <div className="actions">
              <button className="next" type="button" onClick={goToNextMessage}>
                {messageIndex === safeMessages.length - 1 ? "Read again" : "Next"}
              </button>
              <button className="forgive" type="button" onClick={handleForgive}>
                Forgive me? 🙏
              </button>
            </div>

            <p className="thanks" aria-live="polite">{thanks}</p>
          </div>
        </section>
      </main>

      <div className="burst-layer" aria-hidden="true">
        {bursts.map((burst) => (
          <span className="burst" key={burst.id} style={burst.style}>{burst.emoji}</span>
        ))}
      </div>
    </div>
  );
}
