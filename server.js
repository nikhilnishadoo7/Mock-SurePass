const express = require("express");
const panRoutes = require("./routes/panRoutes");

const app = express();
app.use(express.json());

// Routes
app.use("/api/v1/pan", panRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("SurePass Mock Server Running 🚀");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Mock SurePass running on http://localhost:${PORT}`);
});