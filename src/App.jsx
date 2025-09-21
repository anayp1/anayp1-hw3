import { useState } from "react";

const containerStyle = {
  maxWidth: 700,
  margin: "0 auto",
  padding: "24px",
  fontFamily: "system-ui, Arial, sans-serif",
  lineHeight: 1.4,
};

const cardStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: 16,
  marginTop: 12,
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
};

const btnStyle = {
  padding: "12px 16px",
  fontSize: 16,
  borderRadius: 8,
  border: "1px solid #1f2937",
  background: "white",
  cursor: "pointer",
};

function Header() {
  return (
    <div style={{ marginBottom: 16 }}>
      <h1 style={{ margin: 0 }}>🌧️ StormSafe (Prototype)</h1>
      <p style={{ margin: "4px 0 0 0", color: "#6b7280" }}>
        Primary user journey: Alert → Shelters → Resources → Mark Safe
      </p>
    </div>
  );
}

function AlertScreen({ onNext }) {
  return (
    <div style={cardStyle}>
      <h2>⚠️ Flood Warning</h2>
      <p>
        Flooding detected <strong>0.6 miles</strong> away. Rising risk on your
        block in <strong>~2 hours</strong>. Consider preparing to evacuate.
      </p>
      <button style={btnStyle} onClick={onNext}>
        View shelter information →
      </button>
    </div>
  );
}

function ShelterScreen({ onBack, onNext }) {
  const shelters = [
    { name: "Community Center", status: "Open", capacity: "120/200", distance: "1.2 mi" },
    { name: "High School Gym", status: "Filling fast", capacity: "450/500", distance: "2.8 mi" },
    { name: "Civic Hall", status: "Closed (at capacity)", capacity: "300/300", distance: "2.1 mi" },
  ];
  return (
    <div style={cardStyle}>
      <h2>Nearby Shelters</h2>
      {shelters.map((s) => (
        <div key={s.name} style={{ padding: "8px 0", borderBottom: "1px solid #f3f4f6" }}>
          <div style={{ fontWeight: 600 }}>{s.name}</div>
          <div style={{ color: "#374151" }}>
            Status: {s.status} • Capacity: {s.capacity} • {s.distance}
          </div>
        </div>
      ))}
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button style={btnStyle} onClick={onBack}>
          ← Back
        </button>
        <button style={btnStyle} onClick={onNext}>
          View community resources →
        </button>
      </div>
    </div>
  );
}

function ResourcesScreen({ onBack, onNext }) {
  const resources = [
    { title: "Sandbags", where: "Fire Station #12", time: "Today 12–5pm" },
    { title: "Pet Shelter Info", where: "Community Center Annex", time: "Open 24/7" },
    { title: "Volunteer Rides", where: "Neighborhood Group", time: "Call: (555) 010-1212" },
  ];
  return (
    <div style={cardStyle}>
      <h2>Community Resources</h2>
      <ul>
        {resources.map((r) => (
          <li key={r.title}>
            <strong>{r.title}</strong> — {r.where} • {r.time}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button style={btnStyle} onClick={onBack}>
          ← Back
        </button>
        <button style={btnStyle} onClick={onNext}>
          Mark myself safe →
        </button>
      </div>
    </div>
  );
}

function ConfirmationScreen({ onRestart }) {
  return (
    <div style={cardStyle}>
      <h2>✅ You are marked safe</h2>
      <p>
        Your status is now visible to your neighborhood group. Emergency
        responders can see aggregated “safe” counts (no personal details in this prototype).
      </p>
      <button style={btnStyle} onClick={onRestart}>
        Back to start
      </button>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("alert"); // "alert" | "shelters" | "resources" | "done"

  return (
    <div style={containerStyle}>
      <Header />
      {screen === "alert" && <AlertScreen onNext={() => setScreen("shelters")} />}
      {screen === "shelters" && (
        <ShelterScreen onBack={() => setScreen("alert")} onNext={() => setScreen("resources")} />
      )}
      {screen === "resources" && (
        <ResourcesScreen onBack={() => setScreen("shelters")} onNext={() => setScreen("done")} />
      )}
      {screen === "done" && <ConfirmationScreen onRestart={() => setScreen("alert")} />}
      <footer style={{ marginTop: 24, color: "#6b7280", fontSize: 13 }}>
        Prototype only — fake data for CS1060 HW3 user journey
      </footer>
    </div>
  );
}