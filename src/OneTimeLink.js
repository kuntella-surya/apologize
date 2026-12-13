
import React, { useState } from "react";

export default function OneTimeLink() {
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [expiry, setExpiry] = useState("1440");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateLink() {
    setLoading(true);
    setError("");
    setLink("");

    try {
      const response = await fetch("/api/create-link", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message,
          password,
          expiresInMinutes: Number(expiry)
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to generate link");
      }

      setLink(result.link);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Create a private apology link ❤️</h2>

      <textarea
        placeholder="Write your apology..."
        value={message}
        onChange={e => setMessage(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Creator password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <br />

      <select
        value={expiry}
        onChange={e => setExpiry(e.target.value)}
      >
        <option value="5">5 minutes</option>
        <option value="60">1 hour</option>
        <option value="1440">24 hours</option>
        <option value="10080">7 days</option>
      </select>

      <br />

      <button
        onClick={generateLink}
        disabled={loading || !message.trim()}
      >
        {loading ? "Generating..." : "Generate Link"}
      </button>

      {error && <p>{error}</p>}

      {link && (
        <div>
          <p>Your one-time link:</p>
          <input readOnly value={link} />
          <button onClick={() => navigator.clipboard.writeText(link)}>
            Copy Link
          </button>
        </div>
      )}
    </div>
  );
}
