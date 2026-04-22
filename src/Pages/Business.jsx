import React from 'react'
import { SiTheboringcompany } from "react-icons/si";

import { Link } from 'react-router-dom';






function Business() {
  return (
    <>
      <div className="container">
        <div className="contents" style={{ marginLeft: "-4rem", marginTop: "4rem" }}>
          <h1 className='fw-bold' style={{ fontSize: "3rem"}}>You're in great company</h1>
        <div className="underline" style={{background:"#D4FF27", width:"34rem",height:"12px",marginBottom:"10px"}}></div>

          {/* Row 1 */}
          <div className="company mt-5" style={{ display: "flex", justifyContent: "center", gap: "7rem" }}>
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#FF5733" }} />   {/* Orange Red */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#FFC300" }} />   {/* Yellow */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "navy" }} />   {/* Light Green */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#C70039" }} />   {/* Dark Pink */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#900C3F" }} />   {/* Maroon */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#581845" }} />   {/* Purple */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#1ABC9C" }} />   {/* Aqua Green */}
          </div>

          {/* Row 2 */}
          <div className="company" style={{ display: "flex", justifyContent: "center", gap: "7rem" }}>
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#2ECC71" }} />   {/* Green */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#3498DB" }} />   {/* Blue */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#9B59B6" }} />   {/* Violet */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#F39C12" }} />   {/* Amber */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#E74C3C" }} />   {/* Bright Red */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#16A085" }} />   {/* Teal */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#D35400" }} />   {/* Burnt Orange */}
          </div>

          {/* Row 3 */}
          <div className="company" style={{ display: "flex", justifyContent: "center", gap: "7rem" }}>
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#7D3C98" }} />   {/* Dark Purple */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#154360" }} />   {/* Navy Blue */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#1F618D" }} />   {/* Blue Shade */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#196F3D" }} />   {/* Dark Green */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#B7950B" }} />   {/* Golden */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#E67E22" }} />   {/* Orange */}
            <SiTheboringcompany style={{ fontSize: "4rem", color: "#5D6D7E" }} />   {/* Gray Blue */}
          </div>
        </div>
      </div>

 
  <div
      className="box mt-5"
      style={{
        height: "240px",
        width: "90%",
        border: "1px solid black",
        margin: "auto",
        display: "flex",
        justifyContent: "center",
      }}
    >
      {[1, 2, 3, 4].map((item, index) => (
        <div
          className="content"
          key={index}
          style={{
            borderRight: index !== 3 ? "1px solid black" : "none", // last item no border
            width: "25%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "10px",
          }}
        >
          <SiTheboringcompany style={{ fontSize: "4rem", color: "navy" }} />
          <h3 style={{ textAlign: "center", marginTop: "10px" }}>Related Faces</h3>
          <p style={{ textAlign: "center", padding: "10px" }}>
            94% accuracy in identifying family connections in less than 4 mins
          </p>
          <Link to="#" style={{ textDecoration: "underline", color: "black" }}>
            Read Case Study
          </Link>
        </div>
      ))}
    </div>


    </>
  )
}

export default Business
