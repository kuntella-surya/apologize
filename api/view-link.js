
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
    const { token } = req.body || {};

    if (
      typeof token !== "string" ||
      !/^[a-f0-9]{64}$/.test(token)
    ) {
      return res.status(400).json({ error: "Invalid link" });
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from("apology_links")
      .update({ viewed_at: now })
      .eq("token_hash", tokenHash)
      .is("viewed_at", null)
      .gt("expires_at", now)
      .select("message")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(410).json({
        error: "This message has already been viewed or expired."
      });
    }

    return res.status(200).json({
      message: data.message
    });

  } catch (error) {
    console.error("View link error:", error.message);

    return res.status(500).json({
      error: "Unable to open message"
    });
  }
};
