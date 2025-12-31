const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());

const mediaRoutes = require("./routes/media.js");
app.use("/api/video", mediaRoutes);
app.use("/public", express.static(path.join(__dirname, "public")));

const mongodbUrl = "mongodb://localhost:27017/uploadvideoproject";

mongoose.connect(mongodbUrl);
mongoose.connection.on("connected", () => {
  console.log("connected to mongodb..");
});

mongoose.connection.on("error", (err) => {
  console.log("error connecting to mongo", err);
});

app.listen(4000, () => {
  console.log("app is running on port 4000");
});
