// const express = require("express");
// const router = express.Router();

// // Explicitly import node-fetch in a way compatible with CommonJS
// const fetch = (...args) =>
//   import("node-fetch").then(({ default: fetch }) => fetch(...args));

// router.get("/", async (req, res) => {
//   try {
//     console.log("📡 Calling ML service at http://127.0.0.1:8000/predict");

//     const resp = await fetch("http://127.0.0.1:8000/predict");
//     if (!resp.ok) {
//       console.error("❌ ML service responded with status:", resp.status);
//       return res.status(500).json({ error: "ML service error", status: resp.status });
//     }

//     const data = await resp.json();
//     console.log("✅ Received data from ML:", data);

//     res.json(data);
//   } catch (err) {
//     console.error("❌ Forecast API error:", err);
//     res.status(500).json({ error: "ML Service unavailable", details: err.message });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();

const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

router.get("/", async (req, res) => {
  try {
    const city = req.query.city || "Pune"; // default Pune
    console.log(`📡 Calling ML service for city: ${city}`);

    const resp = await fetch(`http://127.0.0.1:8000/predict?city=${city}`);
    if (!resp.ok) {
      console.error("❌ ML service responded with status:", resp.status);
      return res.status(500).json({ error: "ML service error", status: resp.status });
    }

    const data = await resp.json();
    res.json(data);
  } catch (err) {
    console.error("❌ Forecast API error:", err);
    res.status(500).json({ error: "ML Service unavailable", details: err.message });
  }
});

module.exports = router;
