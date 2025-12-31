import React, { useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../../config/constants";
import "./UploadFrom.css";

const UploadForm = ({ getAllMedias }) => {
  const [name, setName] = useState("");
  const [videos, setVideos] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();

    let formdata = new FormData();
    for (let i = 0; i < videos.length; i++) {
      formdata.append("videos", videos[i]);
    }
    formdata.append("name", name);

    axios
      .post("http://localhost:4000/api/video/media/create", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((success) => {
        getAllMedias();
        alert("submitted sccessfully");
      })
      .catch((error) => {
        console.log(error);
        alert("Error happened");
      });
  };
  return (
    <div className="upload">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            className="form-control"
            onChange={(e) => {
              setName(e.target.value);
            }}
          ></input>
        </div>
        <div className="form-group">
          <label htmlFor="videos">Upload Video</label>
          <input
            type="file"
            name="videos"
            id="videos"
            multiple
            className="form-control"
            accept=".mp4,.mkv"
            onChange={(e) => {
              setVideos(e.target.files);
            }}
          ></input>
        </div>
        <button type="submit" className="button">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UploadForm;
