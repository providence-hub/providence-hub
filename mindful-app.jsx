import { useState, useEffect, useRef } from "react";

const emotions = [
  { id: "happy", emoji: "😊", label: "Happy", color: "#FFD93D", bg: "#FFF8DC", desc: "Joyful & positive" },
  { id: "sad", emoji: "😢", label: "Sad", color: "#6B9BD2", bg: "#EBF3FB", desc: "Down or blue" },
  { id: "anxious", emoji: "😰", label: "Anxious", color: "#A29BFE", bg: "#F0EFFE", desc: "Worried or nervous" },
  { id: "angry", emoji: "😠", label: "Angry", color: "#FF7675", bg: "#FFF0EF", desc: "Frustrated or upset" },
  { id: "numb", emoji: "😶", label: "Numb", color: "#B2BEC3", bg: "#F4F6F7", desc: "Empty or disconnected" },
  { id: "overwhelmed", emoji: "🌊", label: "Overwhelmed", color: "#00B894", bg: "#E8FAF5", desc: "Too much at once" },
  { id: "lonely", emoji: "🌑", label: "Lonely", color: "#636E72", bg: "#F0F2F3", desc: "Isolated or alone" },
  { id: "hopeful", emoji: "🌱", label: "Hopeful", color: "#55EFC4", bg: "#EDFDF8", desc: "Looking forward" },
];

const responses = {
  happy: {
    title: "That's wonderful! 🌟",
    message: "It's beautiful that you're feeling happy right now. Hold onto this feeling — you deserve it. Consider journaling what's bringing you joy so you can revisit it on harder days.",
    tools: ["Gratitude journal", "Share joy with someone", "Mindful appreciation"],
    color: "#FFD93D",
    gradient: "linear-gradient(135deg, #FFF8DC, #FFFDE7)",
  },
  sad: {
    title: "It's okay to feel sad 💙",
    message: "Sadness is a natural emotion and it's okay to sit with it. You don't have to fix it right now. Be gentle with yourself — you're doing better than you think.",
    tools: ["5-minute breathing", "Reach out to a friend", "Gentle movement"],
    color: "#6B9BD2",
    gradient: "linear-gradient(135deg, #EBF3FB, #E3F2FD)",
  },
  anxious: {
    title: "You are safe right now 🌿",
    message: "Anxiety can feel overwhelming, but it always passes. Try grounding yourself: name 5 things you can see around you right now. You're here, you're present, and you're okay.",
    tools: ["Box breathing", "5-4-3-2-1 grounding", "Body scan meditation"],
    color: "#A29BFE",
    gradient: "linear-gradient(135deg, #F0EFFE, #EDE7F6)",
  },
  angry: {
    title: "Your feelings are valid 🔥",
    message: "Anger often signals that something important to you has been affected. That's okay. Let's channel this energy safely — try expressing it through movement or writing before responding.",
    tools: ["Physical release", "Write it out", "Cool-down breathing"],
    color: "#FF7675",
    gradient: "linear-gradient(135deg, #FFF0EF, #FFEBEE)",
  },
  numb: {
    title: "You don't have to feel everything at once 🌫️",
    message: "Feeling numb is often your mind's way of protecting you from too much at once. That's okay. Start small — a warm drink, a familiar song, a short walk. Feeling will come back gently.",
    tools: ["Sensory grounding", "Familiar comfort activity", "Talk to someone"],
    color: "#B2BEC3",
    gradient: "linear-gradient(135deg, #F4F6F7, #ECEFF1)",
  },
  overwhelmed: {
    title: "One breath at a time 🌊",
    message: "When everything feels like too much, that's your signal to pause. You don't have to solve everything today. Pick just ONE small thing and focus only on that. The rest can wait.",
    tools: ["Brain dump list", "Priority: just one thing", "4-7-8 breathing"],
    color: "#00B894",
    gradient: "linear-gradient(135deg, #E8FAF5, #E0F7FA)",
  },
  lonely: {
    title: "You are not truly alone 🌙",
    message: "Loneliness is one of the hardest feelings. But right now, someone in the world is feeling exactly what you're feeling. Connection is possible — even small moments count.",
    tools: ["Text one person", "Join an online community", "Self-compassion practice"],
    color: "#636E72",
    gradient: "linear-gradient(135deg, #F0F2F3, #ECEFF1)",
  },
  hopeful: {
    title: "Keep nurturing that light 🌱",
    message: "Hope is powerful — it means a part of you believes things can be better. Trust that instinct. Write down what you're hopeful about and take one small step toward it today.",
    tools: ["Vision journaling", "Set one small goal", "Celebrate past wins"],
    color: "#55EFC4",
    gradient: "linear-gradient(135deg, #EDFDF8, #E0FAF4)",
  },
};

const breathingSteps = ["Breathe in... 4s", "Hold... 4s", "Breathe out... 4s", "Hold... 4s"];

export default function MindfulApp() {
  const [screen, setScreen] = useState("home");
  const [selected, setSelected] = useState(null);
  const [intensity, setIntensity] = useState(5);
  const [note, setNote] = useState("");
  const [breathStep, setBreathStep] = useState(0);
  const [breathActive, setBreathActive] = useState(false);
  const [breathCount, setBreathCount] = useState(0);
  const [pulse, setPulse] = useState(false);
  const intervalRef = useRef(null);
  const [entries, setEntries] = useState([]);
  const [tab, setTab] = useState("check-in");

  useEffect(() => {
    if (breathActive) {
      intervalRef.current = setInterval(() => {
        setBreathStep(s => (s + 1) % 4);
        setPulse(p => !p);
        if (breathStep === 3) setBreathCount(c => c + 1);
      }, 4000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [breathActive, breathStep]);

  const handleSelect = (emotion) => {
    setSelected(emotion);
    setScreen("intensity");
  };

  const handleContinue = () => {
    setScreen("response");
  };

  const handleSave = () => {
    const entry = {
      emotion: selected,
      intensity,
      note,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      date: new Date().toLocaleDateString(),
    };
    setEntries(prev => [entry, ...prev]);
    setScreen("home");
    setSelected(null);
    setNote("");
    setIntensity(5);
    setTab("journal");
  };

  const res = selected ? responses[selected.id] : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: screen === "response" && res ? res.gradient : "linear-gradient(160deg, #0f0c29, #302b63, #24243e)",
      fontFamily: "'Georgia', 'Palatino', serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "0",
      transition: "background 0.8s ease",
    }}>

      {/* Header */}
      <div style={{
        width: "100%",
        maxWidth: 480,
        padding: "28px 24px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <div style={{
            fontSize: 22,
            fontWeight: "bold",
            color: screen === "response" ? "#2d3436" : "#fff",
            letterSpacing: "-0.5px",
          }}>🧠 MindSpace</div>
          <div style={{ fontSize: 11, color: screen === "response" ? "#636e72" : "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase" }}>Your mental wellness companion</div>
        </div>
        {screen !== "home" && (
          <button onClick={() => setScreen("home")} style={{
            background: "rgba(255,255,255,0.15)",
            border: "none",
            borderRadius: 20,
            padding: "6px 14px",
            color: screen === "response" ? "#636e72" : "#fff",
            cursor: "pointer",
            fontSize: 13,
          }}>← Back</button>
        )}
      </div>

      {/* HOME */}
      {screen === "home" && (
        <div style={{ width: "100%", maxWidth: 480, padding: "0 24px 40px" }}>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 8, margin: "28px 0 24px", background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: 5 }}>
            {["check-in", "breathe", "journal"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1,
                padding: "9px 0",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: "bold",
                letterSpacing: 0.5,
                textTransform: "capitalize",
                background: tab === t ? "#fff" : "transparent",
                color: tab === t ? "#302b63" : "rgba(255,255,255,0.6)",
                transition: "all 0.3s",
              }}>{t === "check-in" ? "💭 Check In" : tab === "breathe" ? "🌬️" : ""}{t === "breathe" ? "🌬️ Breathe" : t === "journal" ? "📓 Journal" : ""}</button>
            ))}
          </div>

          {/* CHECK IN TAB */}
          {tab === "check-in" && (
            <>
              <div style={{ color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 6, lineHeight: 1.3 }}>
                How are you feeling<br />right now?
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginBottom: 24 }}>
                No judgment. Just honesty.
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {emotions.map(e => (
                  <button key={e.id} onClick={() => handleSelect(e)} style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1.5px solid rgba(255,255,255,0.1)",
                    borderRadius: 18,
                    padding: "20px 16px",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.25s",
                    backdropFilter: "blur(10px)",
                  }}
                    onMouseEnter={e2 => { e2.currentTarget.style.background = `${e.color}22`; e2.currentTarget.style.borderColor = e.color; }}
                    onMouseLeave={e2 => { e2.currentTarget.style.background = "rgba(255,255,255,0.07)"; e2.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                  >
                    <div style={{ fontSize: 30, marginBottom: 8 }}>{e.emoji}</div>
                    <div style={{ color: "#fff", fontWeight: "bold", fontSize: 15 }}>{e.label}</div>
                    <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, marginTop: 3 }}>{e.desc}</div>
                  </button>
                ))}
              </div>

              <div style={{
                marginTop: 24,
                background: "rgba(255,255,255,0.07)",
                borderRadius: 16,
                padding: "16px 18px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}>
                <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: "bold", marginBottom: 4 }}>🆘 Crisis Support</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, lineHeight: 1.5 }}>
                  If you're in crisis or having thoughts of self-harm, please reach out immediately.<br />
                  <span style={{ color: "#FF7675", fontWeight: "bold" }}>988 Suicide & Crisis Lifeline: Call or text 988</span>
                </div>
              </div>
            </>
          )}

          {/* BREATHE TAB */}
          {tab === "breathe" && (
            <div style={{ textAlign: "center", padding: "10px 0" }}>
              <div style={{ color: "#fff", fontSize: 20, fontWeight: "bold", marginBottom: 6 }}>Box Breathing</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginBottom: 32 }}>4 seconds each phase • calms your nervous system</div>

              <div style={{ position: "relative", display: "inline-block", marginBottom: 32 }}>
                <div style={{
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  background: breathActive
                    ? `radial-gradient(circle, rgba(162,155,254,0.4) 0%, rgba(162,155,254,0.1) 70%)`
                    : "rgba(255,255,255,0.05)",
                  border: "2px solid rgba(162,155,254,0.4)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 2s ease",
                  transform: breathActive && (breathStep === 0 || breathStep === 2) ? "scale(1.12)" : "scale(1)",
                  boxShadow: breathActive ? "0 0 60px rgba(162,155,254,0.3)" : "none",
                }}>
                  <div style={{ fontSize: 36 }}>
                    {breathStep === 0 ? "🌬️" : breathStep === 1 ? "🤐" : breathStep === 2 ? "💨" : "⏸️"}
                  </div>
                  <div style={{ color: "#fff", fontWeight: "bold", marginTop: 8, fontSize: 14 }}>
                    {breathActive ? breathingSteps[breathStep] : "Ready"}
                  </div>
                  {breathActive && <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginTop: 4 }}>Cycle {breathCount + 1}</div>}
                </div>
              </div>

              <div>
                <button onClick={() => setBreathActive(a => !a)} style={{
                  background: breathActive ? "rgba(255,118,117,0.2)" : "rgba(162,155,254,0.3)",
                  border: `2px solid ${breathActive ? "#FF7675" : "#A29BFE"}`,
                  borderRadius: 50,
                  padding: "14px 40px",
                  color: "#fff",
                  fontSize: 16,
                  cursor: "pointer",
                  fontWeight: "bold",
                  letterSpacing: 1,
                }}>
                  {breathActive ? "⏹ Stop" : "▶ Start"}
                </button>
              </div>

              {breathCount > 0 && (
                <div style={{ marginTop: 24, color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                  ✨ Completed {breathCount} {breathCount === 1 ? "cycle" : "cycles"} • Great work
                </div>
              )}
            </div>
          )}

          {/* JOURNAL TAB */}
          {tab === "journal" && (
            <div>
              <div style={{ color: "#fff", fontSize: 20, fontWeight: "bold", marginBottom: 6 }}>Your Journey</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginBottom: 20 }}>Mood check-ins you've saved</div>
              {entries.length === 0 ? (
                <div style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 16,
                  padding: "40px 20px",
                  textAlign: "center",
                  color: "rgba(255,255,255,0.3)",
                }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>📓</div>
                  <div>No entries yet.<br />Do a check-in to get started.</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {entries.map((e, i) => (
                    <div key={i} style={{
                      background: "rgba(255,255,255,0.07)",
                      borderRadius: 16,
                      padding: "16px 18px",
                      border: `1.5px solid ${e.emotion.color}44`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <span style={{ fontSize: 24 }}>{e.emotion.emoji}</span>
                        <div>
                          <div style={{ color: "#fff", fontWeight: "bold", fontSize: 15 }}>{e.emotion.label}</div>
                          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>{e.date} at {e.time} • Intensity {e.intensity}/10</div>
                        </div>
                      </div>
                      {e.note && <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontStyle: "italic" }}>"{e.note}"</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* INTENSITY SCREEN */}
      {screen === "intensity" && selected && (
        <div style={{ width: "100%", maxWidth: 480, padding: "32px 24px" }}>
          <div style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: 24,
            padding: "32px 24px",
            border: "1.5px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
          }}>
            <div style={{ fontSize: 60, textAlign: "center", marginBottom: 16 }}>{selected.emoji}</div>
            <div style={{ color: "#fff", fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 6 }}>
              Feeling {selected.label}
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", textAlign: "center", marginBottom: 32, fontSize: 14 }}>
              How intense is this feeling?
            </div>

            <div style={{ marginBottom: 12 }}>
              <input
                type="range" min={1} max={10} value={intensity}
                onChange={e => setIntensity(Number(e.target.value))}
                style={{ width: "100%", accentColor: selected.color, cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.4)", fontSize: 11, marginTop: 4 }}>
                <span>Mild</span>
                <span style={{ color: "#fff", fontWeight: "bold", fontSize: 24 }}>{intensity}</span>
                <span>Intense</span>
              </div>
            </div>

            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Optional: what's on your mind? (no pressure)"
              style={{
                width: "100%",
                minHeight: 90,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 14,
                padding: "12px 14px",
                color: "#fff",
                fontSize: 14,
                resize: "none",
                outline: "none",
                fontFamily: "Georgia, serif",
                boxSizing: "border-box",
                marginTop: 16,
              }}
            />

            <button onClick={handleContinue} style={{
              width: "100%",
              marginTop: 20,
              padding: "16px",
              borderRadius: 16,
              border: "none",
              background: selected.color,
              color: "#2d3436",
              fontWeight: "bold",
              fontSize: 16,
              cursor: "pointer",
              letterSpacing: 0.5,
            }}>
              Get Support →
            </button>
          </div>
        </div>
      )}

      {/* RESPONSE SCREEN */}
      {screen === "response" && selected && res && (
        <div style={{ width: "100%", maxWidth: 480, padding: "32px 24px 40px" }}>
          <div style={{ fontSize: 60, textAlign: "center", marginBottom: 16 }}>{selected.emoji}</div>

          <div style={{
            background: "#fff",
            borderRadius: 24,
            padding: "28px 24px",
            boxShadow: `0 20px 60px ${res.color}33`,
            marginBottom: 16,
          }}>
            <div style={{ fontSize: 20, fontWeight: "bold", color: "#2d3436", marginBottom: 12 }}>{res.title}</div>
            <div style={{ color: "#636e72", lineHeight: 1.7, fontSize: 15 }}>{res.message}</div>
          </div>

          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "22px 24px",
            boxShadow: `0 10px 40px ${res.color}22`,
            marginBottom: 16,
          }}>
            <div style={{ fontSize: 14, fontWeight: "bold", color: "#2d3436", marginBottom: 14, letterSpacing: 0.5 }}>
              🛠️ Tools that might help
            </div>
            {res.tools.map((tool, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 0",
                borderBottom: i < res.tools.length - 1 ? "1px solid #f0f0f0" : "none",
              }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${res.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>
                  {i === 0 ? "🌬️" : i === 1 ? "✍️" : "🧘"}
                </div>
                <div style={{ color: "#2d3436", fontSize: 14 }}>{tool}</div>
              </div>
            ))}
          </div>

          {intensity >= 8 && (
            <div style={{
              background: "#FFF5F5",
              border: "1.5px solid #FF7675",
              borderRadius: 16,
              padding: "16px 18px",
              marginBottom: 16,
            }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: "#d63031", marginBottom: 6 }}>You marked this as very intense</div>
              <div style={{ color: "#636e72", fontSize: 13, lineHeight: 1.6 }}>
                It may help to talk to someone. <strong>988 Suicide & Crisis Lifeline</strong>: call or text <strong>988</strong>. You don't have to go through this alone.
              </div>
            </div>
          )}

          <button onClick={handleSave} style={{
            width: "100%",
            padding: "16px",
            borderRadius: 16,
            border: "none",
            background: res.color,
            color: "#2d3436",
            fontWeight: "bold",
            fontSize: 16,
            cursor: "pointer",
          }}>
            Save to Journal ✓
          </button>
        </div>
      )}
    </div>
  );
}
