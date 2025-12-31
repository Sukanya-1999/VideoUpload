import "./App.css";
import axios from "axios";
import UploadForm from "./components/UploadFrom";
import UploadList from "./components/UploadsList";
import { useState, useEffect } from "react";

function App() {
  const [medias, setMedias] = useState([]);
  useEffect(() => {
    getAllMedias();
  }, []);

  const getAllMedias = () => {
    axios
      .get("http://localhost:4000/api/video/all")
      .then((result) => {
        console.log(result.data);
        setMedias(result.data);
      })
      .catch((error) => {
        setMedias([]);
        console.log(error);
        alert("Error happened");
      });
  };
  //const [count, setCount] = useState(0);

  return (
    <div className="row">
      <div className="col-md-6">
        <div
          className="card"
          style={{
            height: "auto",
            width: "500px",
            margin: "40px",
            border: "1px solid black",
          }}
        >
          <div className="card-body">
            <UploadForm getAllMedias={getAllMedias} />
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div
          className="card"
          style={{
            height: "auto",
            width: "500px",
            margin: "40px",
            border: "1px solid black",
          }}
        >
          <div className="card-body">
            <UploadList medias={medias} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
