import React from "react";
import "./UploadsList.css";
const BACKEND_URL = "http://localhost:4000";

const UploadsList = ({ medias }) => {
  return (
    <div className="column">
      <table className="table">
        <thead>
          <tr>
            <th width="200">Name</th>
            <th>Videos</th>
          </tr>
        </thead>
        <tbody>
          {medias &&
            medias.map((media) => {
              return (
                <tr>
                  <td>{media.name}</td>
                  <td>
                    <div className="Video-container">
                      {media.videos.map((video) => {
                        return (
                          <video
                            preload="auto"
                            // width="320"
                            // height="240"
                            controls
                            className="video"
                          >
                            <source src={`${BACKEND_URL}${video}`} />
                            ;Your browser does not support the video tag.
                          </video>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default UploadsList;
