import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Map() {
  return (
    <>

      <div className="map" style={{ height: "650px", width: "100%", backgroundColor: "black" }}>
        <div className="row">
          {/* Left Column with Map */}
          <div className="col-md-9 mt-5" style={{ height: "100%" }}>
            <div style={{ display: "flex", justifyContent: "center" }}>
      <iframe
        title="location-map"
        src="https://www.google.com/maps?q=24.8607,67.0011&z=6&output=embed"
        style={{ width: "100%", height: "450px", border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
          </div>

          {/* Right Column with Information */}
          <div className="col-md-3">
            <div className="information me-4">
              <h1 className="fw-bold mt-5" style={{ color: "yellow" }}>
                4 Countries
              </h1>
              <p className="mt-1" style={{ color: "white", fontSize: "1.2rem" }}>
                Saudi Arabia, Palestine, <br /> Pakistan & Turkey
              </p>
              <h1 className="fw-bold mt-1" style={{ color: "yellow" }}>
                1300 +
              </h1>
              <p className="mt-1" style={{ color: "white", fontSize: "1.2rem" }}>
                team of global creators & be <br /> innovators
              </p>
              <h1 className="fw-bold mt-1" style={{ color: "yellow" }}>
                40%
              </h1>
              <p className="mt-1" style={{ color: "white", fontSize: "1.2rem" }}>
                of our global workforce are <br /> women
              </p>
            </div>
          </div>
        </div>
        <marquee behavior="" direction="" className="mt-5" style={{fontSize:"2      rem",color:"white"}}>Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan Pakistan </marquee>
      </div>
    </>
  );
}

export default Map;
