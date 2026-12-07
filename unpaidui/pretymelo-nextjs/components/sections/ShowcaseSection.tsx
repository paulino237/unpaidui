"use client";

import { useEffect, useState } from "react";

interface Track {
  id: string;
  title: string;
  meta: string;
  duration: string;
  durationSec: number;
  cover: string;
}

const TRACKS: Track[] = [
  {
    id: "decadence",
    title: "Decadence",
    meta: "female vocals · Réussite · female",
    duration: "2:51",
    durationSec: 171,
    cover: "/assets/showcase/decadence.jpeg",
  },
  {
    id: "asernum",
    title: "ASERNUM",
    meta: "Drill, duet vocals, male and female voices · Hommage · duo",
    duration: "2:37",
    durationSec: 157,
    cover: "/assets/showcase/asernum.jpeg",
  },
  {
    id: "maman",
    title: "Maman je t'aime",
    meta: "Amapiano · Harmonieux · female",
    duration: "3:33",
    durationSec: 213,
    cover: "/assets/showcase/maman.jpeg",
  },
  {
    id: "stella",
    title: "Stella",
    meta: "R&B · Harmonieux · male",
    duration: "3:22",
    durationSec: 202,
    cover: "/assets/showcase/stella.jpeg",
  },
];

const WAVE_BARS = [
  24, 42, 30, 56, 48, 36, 68, 52, 40, 74, 62, 46, 82, 58, 44, 70, 50, 38, 64,
  48, 32, 58, 72, 44, 36, 62, 52, 40, 28, 46, 60, 38,
];

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function ShowcaseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const current = TRACKS[activeIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= current.durationSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, current.durationSec]);

  const handleSelect = (idx: number) => {
    if (idx === activeIdx) {
      setIsPlaying((p) => !p);
    } else {
      setActiveIdx(idx);
      setElapsed(0);
      setIsPlaying(true);
    }
  };

  const progressRatio =
    current.durationSec > 0 ? elapsed / current.durationSec : 0;

  return (
    <section
      id="examples"
      style={{
        paddingTop: "96px",
        paddingBottom: "96px",
        backgroundColor: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="chakra-container"
        style={{
          maxWidth: "1200px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "24px",
          paddingRight: "24px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "56px",
            alignItems: "center",
          }}
        >
          {/* Left column: Heading + 4 interactive tracks + CTA */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "28px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <h2
                className="chakra-heading"
                style={{
                  fontWeight: 800,
                  color: "#111116",
                  fontSize: "clamp(2rem, 3.8vw, 3rem)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.04em",
                  margin: 0,
                }}
              >
                Ils ont créé ça avec <br />
                <span style={{ color: "#7c3aed" }}>pretymelo</span>
              </h2>
              <p
                style={{
                  fontSize: "17px",
                  lineHeight: 1.6,
                  color: "#6b6b76",
                  maxWidth: "420px",
                  margin: 0,
                }}
              >
                Écoutez les créations officielles générées en quelques secondes
                avec notre Studio.
              </p>
            </div>

            <div
              style={{
                width: "100%",
                maxWidth: "512px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {TRACKS.map((track, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "10px 16px 10px 10px",
                      borderRadius: "16px",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      backgroundColor: active ? "#f5f3ff" : "#f7f7f9",
                      border: active
                        ? "1px solid #c4b5fd"
                        : "1px solid #ebebf0",
                    }}
                  >
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "12px",
                        overflow: "hidden",
                        flexShrink: 0,
                        backgroundColor: "rgba(0,0,0,0.05)",
                      }}
                    >
                      <img
                        src={track.cover}
                        alt={track.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: "15px",
                          color: "#111116",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {track.title}
                      </div>
                      <div
                        style={{
                          fontSize: "13px",
                          color: "#6b6b76",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {track.meta}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#6b6b76",
                        flexShrink: 0,
                      }}
                    >
                      {track.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            <a
              href="/onboarding"
              className="chakra-button"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                borderRadius: "9999px",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: 600,
                color: "#ffffff",
                textDecoration: "none",
                background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                boxShadow: "0 10px 25px rgba(124, 58, 237, 0.25)",
              }}
            >
              <span>Créer la mienne</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right column: Featured Interactive Audio Player Card */}
          <div style={{ width: "100%", minWidth: 0 }}>
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "24px",
                backgroundColor: "#ffffff",
                padding: "28px",
                border: "1px solid #ebebf0",
                boxShadow: "0 24px 60px rgba(17, 17, 22, 0.06)",
              }}
            >
              {/* Ambient cover blur */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  pointerEvents: "none",
                  top: "-25%",
                  left: "-15%",
                  right: "-15%",
                  height: "75%",
                  backgroundImage: `url("${current.cover}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter: "blur(60px) saturate(1.6)",
                  opacity: 0.42,
                  maskImage:
                    "linear-gradient(to bottom, black 35%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 35%, transparent 100%)",
                }}
              />

              {/* Cover Art */}
              <div
                style={{
                  position: "relative",
                  zIndex: 10,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "24px",
                    width: "260px",
                    height: "260px",
                    boxShadow: "0 20px 44px rgba(0, 0, 0, 0.16)",
                  }}
                >
                  <img
                    src={current.cover}
                    alt={current.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>

              {/* Track Title & Meta */}
              <div
                style={{
                  position: "relative",
                  zIndex: 10,
                  marginBottom: "20px",
                }}
              >
                <h3
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: "#111116",
                    margin: 0,
                  }}
                >
                  {current.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#6b6b76",
                    marginTop: "4px",
                    marginBottom: 0,
                  }}
                >
                  {current.meta}
                </p>
              </div>

              {/* Play Button + Waveform */}
              <div
                style={{
                  position: "relative",
                  zIndex: 10,
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause" : "Lecture"}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    color: "#ffffff",
                    flexShrink: 0,
                    cursor: "pointer",
                    border: "none",
                    width: "52px",
                    height: "52px",
                    backgroundColor: "#7c3aed",
                    boxShadow: "0 8px 20px rgba(124, 58, 237, 0.32)",
                  }}
                >
                  {isPlaying ? (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ marginLeft: "2px" }}
                    >
                      <polygon points="6 3 20 12 6 21 6 3" />
                    </svg>
                  )}
                </button>

                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      height: "48px",
                      gap: "3px",
                    }}
                  >
                    {WAVE_BARS.map((h, i) => {
                      const activeBar = i / WAVE_BARS.length <= progressRatio;
                      return (
                        <div
                          key={i}
                          style={{
                            flex: 1,
                            borderRadius: "9999px",
                            height: `${h}%`,
                            backgroundColor: activeBar ? "#7c3aed" : "#e4e4ea",
                            transition: "background-color 0.2s ease",
                          }}
                        />
                      );
                    })}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#6b6b76",
                    }}
                  >
                    <span>{formatTime(elapsed)}</span>
                    <span>{current.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
