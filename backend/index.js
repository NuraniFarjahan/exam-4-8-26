require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { dbConnect } = require("./database/db.config");
const routers = require("./routes");
const app = express();

app.use(express.json());
app.use(cors({ origin: true }));
app.use(routers);
app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({ message: err.message || "Server error" });
});

(async () => {
  try {
    dbConnect();
    app.listen(process.env.PORT || 3000, () => console.log("Server is running"));
  } catch (error) {
    console.log("Something Wrong");
  }
})();
