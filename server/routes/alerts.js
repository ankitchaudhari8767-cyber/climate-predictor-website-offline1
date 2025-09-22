const express = require("express");
const router = express.Router();

const alerts = [
  { message: "⚠️ Heavy Rain expected in Pune", location: [18.5204, 73.8567] },
  { message: "⚠️ Heatwave Alert in Delhi", location: [28.7041, 77.1025] },
  { message: "⚠️ Thunderstorm Alert in Mumbai", location: [19.076, 72.8777] }
];

router.get("/", (req, res) => {
  res.json(alerts);
});

module.exports = router;