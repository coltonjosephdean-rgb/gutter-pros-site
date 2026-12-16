const express = require("express");
const path = require("path");
const checkoutRouter = require("./routes/checkout");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(checkoutRouter);

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Gutter Pros running on http://localhost:${PORT}`);
});
