//

const express = require("express");
const mediaController = require("../controller/mediaController");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (!fs.existsSync("public")) {
      fs.mkdirSync("public");
    }
    if (!fs.existsSync("public/videos")) {
      fs.mkdirSync("public/videos");
    }
    cb(null, "public/videos");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    if (ext !== ".mkv" && ext !== ".mp4") {
      return cb(new Error("Only .mp4 and .mkv videos are allowed"));
    }
    cb(null, true);
  },
});

const router = express.Router();

router.get("/all", mediaController.getAll);

// Correct route path
router.post("/media/create", upload.array("videos", 3), mediaController.create);

module.exports = router;
