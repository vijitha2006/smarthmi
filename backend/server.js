const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/sensor-data", (req, res) => {
  res.json({
    temp: Math.floor(Math.random() * 100),
    rpm: Math.floor(Math.random() * 3000),
    pressure: Math.floor(Math.random() * 10),
    status: "LIVE"
  });
});

app.listen(5000, () => {
  console.log("Sensor API running on http://localhost:5000/sensor-data");
});