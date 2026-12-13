
const { createClient } = require("@supabase/supabase-js");
const crypto = require("crypto");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY,
  {
    auth: {
      persistSession: false
    }
  }
);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, expiresInMinutes, password } = req.body || {};

    if (password !== process.env.CREATE_LINK_PASSWORD) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 10000
    ) {
      return res.status(400).json({ error: "Invalid message" });
    }

    const duration = Number(expiresInMinutes);

    if (
      !Number.isInteger(duration) ||
      duration < 1 ||
      duration > 10080
    ) {
      return res.status(400).json({ error: "Invalid expiry duration" });
    }

    const token = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const expiresAt = new Date(
      Date.now() + duration * 60000
    ).toISOString();

    const { error } = await supabase
      .from("apology_links")
      .insert({
        token_hash: tokenHash,
        message: message.trim(),
        expires_at: expiresAt
      });

    if (error) throw error;

    const baseUrl = process.env.APP_URL.replace(/\/$/, "");

    return res.status(200).json({
      link: `${baseUrl}/?view=${token}`,
      expiresAt
    });

  } catch (error) {
    console.error("Create link error:", error.message);
    return res.status(500).json({
      error: "Unable to create link"
    });
  }
};
