require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

connectDB();

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to PhosConnect API",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
