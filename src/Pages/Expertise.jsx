import React from 'react'
import { Link } from 'react-router-dom'
import { PiBrainLight } from "react-icons/pi";
import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { FaChessKnight } from "react-icons/fa";
import { FiCodesandbox } from "react-icons/fi";
import { GoRocket } from "react-icons/go";
import { MdSecurity } from "react-icons/md";

function Expertise() {
  return (
   <div className="main" style={{background:"black",color:"white"}}>
  <div style={{ display: "flex", justifyContent: "space-around", gap: "0px", alignItems:"center" }}>
      
      {/* Icon 1 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <PiBrainLight size={40} color="#FFD700" />
        <span style={{ textAlign: "center", marginTop: "5px" }}>
          Artificial<br/>Intelligence & Data
        </span>
      </div>

      {/* Icon 2 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <HiOutlineComputerDesktop size={40} color="#FFD700" />
        <span style={{ textAlign: "center", marginTop: "5px" }}>
         Software

<br />development & QA
        </span>
      </div>

      {/* Icon 3 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <FaChessKnight size={40} color="#FFD700" />
        <span style={{ textAlign: "center", marginTop: "5px" }}>
          Strategy
& <br />business consulting
        </span>
      </div>

      {/* Icon 4 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <FiCodesandbox size={40} color="#FFD700" />
        <span style={{ textAlign: "center", marginTop: "5px" }}>
          Enterprise<br />plateforms
        </span>
      </div>



      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <GoRocket size={40} color="#FFD700" />
        <span style={{ textAlign: "center", marginTop: "5px" }}>
          New<br />Production
        </span>
      </div>

      {/* Icon 5 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <MdSecurity size={40} color="#FFD700" />
        <span style={{ textAlign: "center", marginTop: "5px" }}>
          Cloud<br />Security
        </span>
      </div>

  </div>
</div>

  )
}

export default Expertise