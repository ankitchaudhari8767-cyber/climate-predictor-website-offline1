const express = require("express");
const cors = require("cors");

const forecastRoutes = require("./routes/forecast");
const alertRoutes = require("./routes/alerts");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/forecast", forecastRoutes);
app.use("/api/alerts", alertRoutes);

app.listen(5000, () => console.log("🚀 Server running at http://localhost:5000"));