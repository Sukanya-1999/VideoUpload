const Media = require("../Models/mediaModel");

exports.getAll = async (req, res) => {
  try {
    const media = await Media.find();

    res.json(media);
  } catch (error) {
    console.log(error);
    res.status(400).json(error);
  }
};
//backedn/public / videos / file_name.mp4;
exports.create = async (req, res) => {
  const { name } = req.body;
  let videosPaths = [];
  if (Array.isArray(req.files) && req.files.length > 0) {
    for (let video of req.files) {
      videosPaths.push("/" + video.path);
    }
  }

  try {
    const createMedia = await Media.create({
      name,
      videos: videosPaths,
    });
    console.log("req.files:", req.files);
    res.json({ message: "Media created succesfully", createMedia });
  } catch (error) {
    console.log(error);
    res.status(400).json(error);
  }
};
