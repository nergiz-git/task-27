import React from "react";
import mapImage from "../assets/map.jpg";

function Image() {
  return (
    <>
      <div className="w3-container">
        <img src={mapImage} className="w3-image" style={{ width: "100%" }} />
      </div>
    </>
  );
}

export default Image;
