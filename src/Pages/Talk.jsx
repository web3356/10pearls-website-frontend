import React, { useState } from 'react';

function Talk() {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="main"
      style={{ display: "flex", justifyContent: "center", fontSize: "1.3rem", color: "white" }}
    >
      <div
        className="box p-5"
        style={{ width: "100%", minHeight: "350px", backgroundColor: "#D4FF27" }}
      >
        <h1>Let us accelerate your</h1>

        <div
          className="content mt-4"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          {/* Left side */}
          <div className="black" style={{ backgroundColor: "black", width: "15rem", height: "3.5rem", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <h1 className="fw-bold" style={{ color: "white", fontSize:"1.5rem" }}>Integration</h1>
          </div>

          {/* Right side */}
          <button
            className="btn"
            style={{
              height: "3rem",
              width: "9rem",
              backgroundColor: hover ? "black" : "white",
              color: hover ? "white" : "black",
              border: "1px solid black",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Let's connect
          </button>
        </div>
      </div>
    </div>
  );
}

export default Talk;
