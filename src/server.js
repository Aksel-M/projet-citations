const express = require("express");
const citationAleatoire = require("./app");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Bienvenue sur le générateur de citations !");
});

app.get("/quote", (req, res) => {
  res.json({ citation: citationAleatoire() });
});

app.listen(PORT, () => {
  console.log(`✅ Serveur en ligne sur http://localhost:${PORT}`);
});
