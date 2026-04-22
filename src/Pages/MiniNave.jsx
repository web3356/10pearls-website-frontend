import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosArrowRoundDown } from "react-icons/io";

function MiniNave() {
  return (
    <>
      <nav  
        style={{
          height: "55px",
          backgroundColor: "#D4FF27",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          textDecoration: "none",
          position: "sticky",    // 👈 Sticky position
          top: "13vh",           // 👈 TopNavbar ke niche stick kare
          zIndex: 999,
        }}
      >
        <ul style={{ 
          display: "flex", 
          listStyle: "none", 
          gap: "3.7rem", 
          margin: 0, 
          padding: 0,
          fontSize:"20px",
          fontFamily:"sans-serif",
          marginLeft:"3.8rem", 
          color:"black" 
        }}>
          <li><Link to="" style={{textDecoration:"none" , color:"black" }}>Expertise<IoIosArrowRoundDown /> </Link></li>
          <li><Link to="" style={{textDecoration:"none" , color:"black" }}>Clients<IoIosArrowRoundDown /></Link></li>
          <li><Link to="" style={{textDecoration:"none" , color:"black" }}>Advantages<IoIosArrowRoundDown /></Link></li>
          <li><Link to="" style={{textDecoration:"none" , color:"black" }}>Awards<IoIosArrowRoundDown /></Link></li>
          <li><Link to="" style={{textDecoration:"none" , color:"black" }}>Insights<IoIosArrowRoundDown /></Link></li>
          <li><Link to="" style={{textDecoration:"none" , color:"black" }}>Team<IoIosArrowRoundDown /></Link></li>
        </ul>
      </nav>
    </>
  )
}

export default MiniNave
