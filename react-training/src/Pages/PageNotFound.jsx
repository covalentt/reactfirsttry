import { useEffect, useMemo, useState } from "react";

const COLORS = [
  "#7F77DD", "#1D9E75", "#D4537E", "#378ADD",
  "#EF9F27", "#D85A30", "#5DCAA5", "#97C459",
];

const EMOJIS = ["🌙", "✨", "💫", "🌟", "⚡", "🎈", "🪐", "☄️", "🔭", "🎉"];

function seededRandom(i, salt = 12345) {
  const t = (i + salt) * 9301 + 49297;
  return ((t % 233280) / 233280);
}

function useParticles(count) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r1 = seededRandom(i, 101);
        const r2 = seededRandom(i, 202);
        const r3 = seededRandom(i, 303);
        return {
          id: i,
          left: r1 * 100,
          color: COLORS[i % COLORS.length],
          width: 6 + r2 * 6,
          height: 6 + r3 * 8,
          isCircle: r1 > 0.5,
          duration: 2.5 + r2 * 3,
          delay: -r3 * 4,
          opacity: 0.7 + r1 * 0.3,
        };
      }),
    [count]
  );
}

function useFloaties(count) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = seededRandom(i, 401);
        const b = seededRandom(i, 502);
        const c = seededRandom(i, 603);
        return {
          id: i,
          emoji: EMOJIS[i % EMOJIS.length],
          left: 5 + a * 88,
          top: 5 + b * 88,
          fontSize: 16 + c * 16,
          duration: 3 + a * 4,
          delay: -b * 5,
        };
      }),
    [count]
  );
}

const keyframes = `
  @keyframes _confettiFall {
    0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
    100% { transform: translateY(480px) rotate(720deg); opacity: 0; }
  }
  @keyframes _float {
    0%, 100% { transform: translateY(0) rotate(-3deg); }
    50%       { transform: translateY(-14px) rotate(3deg); }
  }
  @keyframes _bounce {
    0%,  100% { transform: translateY(0)    scaleY(1);    }
    40%        { transform: translateY(-30px) scaleY(1.06); }
    60%        { transform: translateY(-18px) scaleY(0.97); }
  }
  @keyframes _glow {
    0%,  100% { text-shadow: 0 0 0px transparent; }
    50%        { text-shadow: 0 0 48px rgba(127,119,221,0.55); }
  }
  @keyframes _pop {
    0%   { transform: scale(0) rotate(-15deg); opacity: 0; }
    60%  { transform: scale(1.2) rotate(5deg);  opacity: 1; }
    100% { transform: scale(1)   rotate(0deg);  opacity: 1; }
  }
  @keyframes _spinCW  { to { transform: rotate(360deg);  } }
  @keyframes _spinCCW { to { transform: rotate(-360deg); } }
  @keyframes _wiggle {
    0%, 100% { transform: rotate(-6deg); }
    50%       { transform: rotate(6deg);  }
  }
  @keyframes _rainbow {
    0%   { color: #7F77DD; }
    16%  { color: #1D9E75; }
    33%  { color: #D4537E; }
    50%  { color: #378ADD; }
    66%  { color: #D85A30; }
    83%  { color: #EF9F27; }
    100% { color: #7F77DD; }
  }
  @keyframes _fadeUp {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  @keyframes _rocketShake {
    0%,  100% { transform: rotate(-6deg) translateY(0);  }
    25%         { transform: rotate(6deg)  translateY(-4px); }
    75%         { transform: rotate(-3deg) translateY(4px);  }
  }
`;

const s = {
  wrap: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
    overflow: "hidden",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    background: "var(--bg, #0d0d14)",
    color: "var(--fg, #f0eeff)",
  },
  confettiLayer: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    overflow: "hidden",
  },
  floatiesLayer: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
  },
  orbit: {
    position: "relative",
    width: 160,
    height: 160,
    margin: "0 auto 0.5rem",
    animation: "_pop 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.05s both",
  },
  ring1: {
    position: "absolute",
    inset: 0,
    borderRadius: "50%",
    border: "1.5px dashed rgba(127,119,221,0.4)",
    animation: "_spinCW 8s linear infinite",
  },
  ring2: {
    position: "absolute",
    inset: 20,
    borderRadius: "50%",
    border: "1.5px dashed rgba(127,119,221,0.2)",
    animation: "_spinCCW 5s linear infinite",
  },
  satellite1: {
    position: "absolute",
    top: -14,
    left: "50%",
    transform: "translateX(-50%)",
    fontSize: 22,
  },
  satellite2: {
    position: "absolute",
    bottom: 4,
    right: -10,
    fontSize: 17,
  },
  planet: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
    fontSize: 48,
    animation: "_wiggle 2.5s ease-in-out infinite",
  },
  numRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    animation: "_pop 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.15s both",
    lineHeight: 1,
  },
  four: {
    display: "inline-block",
    fontSize: "clamp(80px, 18vw, 128px)",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    color: "inherit",
    animation: "_glow 3s ease-in-out infinite",
  },
  four2: {
    display: "inline-block",
    fontSize: "clamp(80px, 18vw, 128px)",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    color: "inherit",
    animation: "_glow 3s ease-in-out infinite 0.4s",
  },
  zero: {
    display: "inline-block",
    fontSize: "clamp(80px, 18vw, 128px)",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    color: "inherit",
    animation: "_bounce 1.4s ease-in-out infinite",
  },
  title: {
    fontSize: "clamp(18px, 4vw, 24px)",
    fontWeight: 600,
    textAlign: "center",
    margin: "0.75rem 0 0.4rem",
    animation: "_fadeUp 0.6s 0.3s ease-out both",
    color: "inherit",
  },
  rainbow: {
    animation: "_rainbow 4s linear infinite",
  },
  subtitle: {
    fontSize: "clamp(14px, 3vw, 16px)",
    textAlign: "center",
    opacity: 0.6,
    lineHeight: 1.7,
    maxWidth: 420,
    marginBottom: "1.75rem",
    animation: "_fadeUp 0.6s 0.5s ease-out both",
    color: "inherit",
  },
  btnGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
    animation: "_fadeUp 0.6s 0.7s ease-out both",
  },
  btnPrimary: {
    padding: "11px 26px",
    borderRadius: 12,
    border: "none",
    background: "#7F77DD",
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 0.15s, background 0.15s",
    fontFamily: "inherit",
  },
  btnSecondary: {
    padding: "11px 26px",
    borderRadius: 12,
    border: "1.5px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.06)",
    color: "inherit",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    transition: "transform 0.15s, background 0.15s",
    fontFamily: "inherit",
    backdropFilter: "blur(4px)",
  },
};

export default function PageNotFound() {
  const confetti = useParticles(30);
  const floaties = useFloaties(10);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = keyframes;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleHome = () => {
    window.location.href = "/";
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "/";
    }
  };

  const handleReport = () => {
    window.location.href = "mailto:support@yourapp.com?subject=Broken link reported";
  };

  const btnHover = {
    primary: { background: "#534AB7", transform: "scale(1.05) translateY(-2px)" },
    secondary: { background: "rgba(255,255,255,0.12)", transform: "scale(1.05) translateY(-2px)" },
  };

  return (
    <div style={s.wrap}>
      <div style={s.confettiLayer}>
        {confetti.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.left}%`,
              top: 0,
              width: p.width,
              height: p.height,
              borderRadius: p.isCircle ? "50%" : 2,
              background: p.color,
              opacity: p.opacity,
              animation: `_confettiFall ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div style={s.floatiesLayer}>
        {floaties.map((f) => (
          <div
            key={f.id}
            style={{
              position: "absolute",
              left: `${f.left}%`,
              top: `${f.top}%`,
              fontSize: f.fontSize,
              opacity: 0.55,
              pointerEvents: "none",
              animation: `_float ${f.duration}s ease-in-out ${f.delay}s infinite`,
            }}
          >
            {f.emoji}
          </div>
        ))}
      </div>

      <div style={s.orbit}>
        <div style={s.ring1}>
          <span style={s.satellite1}>🛸</span>
        </div>
        <div style={s.ring2}>
          <span style={s.satellite2}>⭐</span>
        </div>
        <div style={s.planet}>🌍</div>
      </div>

      <div style={s.numRow}>
        <span style={s.four}>4</span>
        <span style={s.zero}>0</span>
        <span style={s.four2}>4</span>
      </div>

      <h1 style={s.title}>
        Whoa, you've drifted into{" "}
        <span style={s.rainbow}>deep space!</span>
      </h1>

      <p style={s.subtitle}>
        This page packed its bags and left. Nobody knows where it went. 🌌
        <br />
        Don't worry — the rest of the universe is still here.
      </p>

      <div style={s.btnGroup}>
        <button
          style={{
            ...s.btnPrimary,
            ...(hoveredBtn === "home" ? btnHover.primary : {}),
          }}
          onMouseEnter={() => setHoveredBtn("home")}
          onMouseLeave={() => setHoveredBtn(null)}
          onClick={handleHome}
        >
          🚀 Back to home
        </button>

        <button
          style={{
            ...s.btnSecondary,
            ...(hoveredBtn === "back" ? btnHover.secondary : {}),
          }}
          onMouseEnter={() => setHoveredBtn("back")}
          onMouseLeave={() => setHoveredBtn(null)}
          onClick={handleBack}
        >
          ← Go back
        </button>

        <button
          style={{
            ...s.btnSecondary,
            ...(hoveredBtn === "report" ? btnHover.secondary : {}),
          }}
          onMouseEnter={() => setHoveredBtn("report")}
          onMouseLeave={() => setHoveredBtn(null)}
          onClick={handleReport}
        >
          🐛 Report a bug
        </button>
      </div>
    </div>
  );
}   