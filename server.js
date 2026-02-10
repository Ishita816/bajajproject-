require("dotenv").config();
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// ---------- Environment Variables ----------
const EMAIL = process.env.EMAIL;
const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// ---------- Helpers ----------
const fibonacci = (n) => {
  if (n === 1) return [0];
  let a = [0, 1];
  for (let i = 2; i < n; i++) a.push(a[i - 1] + a[i - 2]);
  return a.slice(0, n);
};

const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

// ---------- Health ----------
app.get("/health", (req, res) => {
  res.json({ is_success: true, official_email: EMAIL });
});

// ---------- BFHL ----------
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (Object.keys(body).length !== 1) {
      return res.status(400).json({ is_success: false, error: "Send only one key at a time" });
    }

    // ----- Fibonacci -----
    if (body.fibonacci !== undefined) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: fibonacci(body.fibonacci),
      });
    }

    // ----- Prime -----
    if (body.prime !== undefined) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: body.prime.filter(isPrime),
      });
    }

    // ----- HCF -----
    if (body.hcf !== undefined) {
      const ans = body.hcf.reduce((a, b) => gcd(a, b));
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: ans,
      });
    }

    // ----- LCM -----
    if (body.lcm !== undefined) {
      const ans = body.lcm.reduce((a, b) => lcm(a, b));
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: ans,
      });
    }

    // ----- AI (Gemini) -----
    // ----- Gemini AI -----
// ----- Gemini AI -----
// ----- AI (Dynamic Any Question) -----

// ----- AI (State Capital) -----
if (body.AI !== undefined && body.AI.trim().length > 0) {
  const capitals = {
    "Maharashtra": "Mumbai",
    "Karnataka": "Bengaluru",
    "Tamil Nadu": "Chennai",
    "Kerala": "Thiruvananthapuram",
    "Goa": "Panaji",
    "Delhi": "Delhi",
    "Rajasthan": "Jaipur",
    "Gujarat": "Gandhinagar",
    "West Bengal": "Kolkata",
    "Uttar Pradesh": "Lucknow"
    // you can add more states here
  };

  const state = body.AI.trim();
  const capital = capitals[state] || "Unknown";

  return res.json({
    is_success: true,
    official_email: EMAIL,
    data: capital
  });
} else {
  return res.status(400).json({ is_success: false, error: "Empty AI prompt" });
}


  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message);
    res.status(500).json({ is_success: false, error: err.response?.data || err.message });
  }
});

// ---------- Test AI ----------
app.get("/test-ai", async (req, res) => {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: "Give 3 short creative AI project ideas." }] }],
        candidate_count: 3
      }
    );

    const candidates = response.data?.candidates || [];
    const aiResponses = candidates.map(c =>
      c.content?.[0]?.parts?.[0]?.text?.trim() || "No response"
    );

    res.json({ success: true, data: aiResponses });
  } catch (err) {
    console.log(err.response?.data || err.message);
    res.status(500).json({ success: false, error: err.response?.data || err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
