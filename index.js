const express = require("express");
const app = express();
const PORT = 3000;

// Ruta: Celsius → Fahrenheit
app.get("/convert/celsius-to-fahrenheit/:value", (req, res) => {
  const value = parseFloat(req.params.value);
  const result = (value * 9) / 5 + 32;
  res.json({ celsius: value, fahrenheit: result });
});

// Ruta: Fahrenheit → Celsius
app.get("/convert/fahrenheit-to-celsius/:value", (req, res) => {
  const value = parseFloat(req.params.value);
  const result = ((value - 32) * 5) / 9;
  res.json({ fahrenheit: value, celsius: result });
});

// Ruta: Kilómetros → Millas
app.get("/convert/km-to-miles/:value", (req, res) => {
  const value = parseFloat(req.params.value);
  const result = value * 0.621371;
  res.json({ km: value, miles: result });
});

// Ruta: Millas → Kilómetros
app.get("/convert/miles-to-km/:value", (req, res) => {
  const value = parseFloat(req.params.value);
  const result = value * 1.60934;
  res.json({ miles: value, km: result });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
