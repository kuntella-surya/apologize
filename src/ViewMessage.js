
import React, { useState } from "react";

export default function ViewMessage({ token }) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("ready");

  async function openMessage() {
    if (status !== "ready") return;

    setStatus("loading");

    try {
      const response = await fetch("/api/view-link", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ token })
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus("expired");
        return;
      }

      setMessage(result.message);
      setStatus("opened");

    } catch {
      setStatus("error");
    }
  }

  if (status === "ready") {
    return (
      <div>
        <h2>Someone has sent you a message ❤️</h2>
        <p>This message can only be opened once.</p>
        <button onClick={openMessage}>
          Open Message
        </button>
      </div>
    );
  }

  if (status === "loading") {
    return <p>Opening message...</p>;
  }

  if (status === "expired") {
    return <h2>This message has already been viewed or expired.</h2>;
  }

  if (status === "error") {
    return (
      <div>
        <p>Unable to open the message. Please check your connection.</p>
        <button onClick={openMessage}>Try Again</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Your message ❤️</h2>
      <p style={{ whiteSpace: "pre-wrap" }}>{message}</p>
    </div>
  );
}
