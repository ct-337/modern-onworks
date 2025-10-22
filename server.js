const express = require("express");
const app = express();
const DISTRO_MAP = {
  ubuntu: "https://your-vnc-host/ubuntu",
  debian: "https://your-vnc-host/debian",
  fedora: "https://your-vnc-host/fedora"
};

app.use(express.static("public"));

app.get("/launch", (req, res) => {
  const distro = req.query.distro;
  const url = DISTRO_MAP[distro] || DISTRO_MAP.ubuntu;
  res.json({ url });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
