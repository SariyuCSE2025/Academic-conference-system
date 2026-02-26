import React, { useState } from "react";

function Schedule() {
  const [registered, setRegistered] = useState([]);

  const sessions = [
    {
      id: 1,
      title: "AI in Healthcare",
      speaker: "Dr. Ravi Kumar",
      time: "10:00 AM - 11:00 AM",
      location: "Hall A — Room 204"
    },
    {
      id: 2,
      title: "Deep Learning Workshop",
      speaker: "Prof. Sneha Rao",
      time: "11:30 AM - 12:30 PM",
      location: "Hall B — Room 102"
    }
  ];

  const handleRegister = (id) => {
    if (!registered.includes(id)) {
      setRegistered([...registered, id]);
    }
  };

  return (
    <div style={{ padding: "40px", background: "#0f172a", minHeight: "100vh" }}>
      <h2 style={{ color: "white", textAlign: "center" }}>
        Conference Schedule
      </h2>

      {sessions.map((session) => {
        const isRegistered = registered.includes(session.id);

        return (
          <div
            key={session.id}
            style={{
              background: "#1f2937",
              padding: "25px",
              margin: "20px auto",
              borderRadius: "15px",
              color: "white",
              maxWidth: "600px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
              transition: "0.3s"
            }}
          >
            <h3>{session.title}</h3>
            <p><strong>Speaker:</strong> {session.speaker}</p>
            <p>{session.time}</p>
            <p>{session.location}</p>

            <button
              onClick={() => handleRegister(session.id)}
              disabled={isRegistered}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                cursor: isRegistered ? "not-allowed" : "pointer",
                background: isRegistered ? "#10b981" : "#2563eb",
                color: "white",
                fontWeight: "bold"
              }}
            >
              {isRegistered ? "Registered ✔" : "Register Now"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Schedule;