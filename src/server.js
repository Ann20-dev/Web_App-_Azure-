const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const publicPath = path.join(__dirname, "..", "public");

app.use(express.static(publicPath));

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "azure-devops-web-app",
    timestamp: new Date().toISOString()
  });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

app.listen(port, () => {
  console.log(`Web app listening on port ${port}`);
});
