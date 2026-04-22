import React from 'react'
import { Link } from 'react-router-dom'
import { SiTheboringcompany } from "react-icons/si";

function Awards() {
  return (
    <>
      <div
        className="awards"
        style={{
          minHeight: "700px",
          width: "100%",
          marginTop: "2rem",
          padding: "2rem",
          color: "black", // 👈 default sab black
        }}
      >
        {/* Heading */}
        <div className="content mb-5" style={{ marginLeft: "2rem", color: "black" }}>
          <h1>Awards & recognitions</h1>
          <p>
            Recognized by world-class brands as a purpose-driven digital tech
            partner.
          </p>
          <Link to="" style={{ color: "black" }}>
            View our full list of awards.
          </Link>
        </div>

        {/* Awards Grid */}
        <div className="icons">
          <div className="row g-4">
            
            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>AI experts</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                2024 & 2022 Exelon IT Honor Roll for Diversity,<br /> Equity & Inclusion (DEI)
              </Link>
            </div>


            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Innovation Award</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Winner of Global Tech Innovation Awards 2023
              </Link>
            </div>

            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Top Employer</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Recognized as a Top IT Employer 2022
              </Link>
            </div>

            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Best Startup Partner</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Awarded by Startup World Forum 2021
              </Link>
            </div>

            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Client Success</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Recognized for 98% client satisfaction 2020-2024
              </Link>
            </div>

            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Tech Leadership</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Global Leader in AI Solutions 2023
              </Link>
            </div>
            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Tech Leadership</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Global Leader in AI Solutions 2023
              </Link>
            </div>
            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Tech Leadership</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Global Leader in AI Solutions 2023
              </Link>
            </div>
            <div className="col-md-4 mt-5" style={{ color: "black" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <SiTheboringcompany style={{ fontSize: "3rem", color: "#900C3F" }} />
                <h2 style={{ margin: 0 }}>Tech Leadership</h2>
              </div>
              <Link to="/" style={{ color: "black", display: "block", marginTop: "8px" }}>
                Global Leader in AI Solutions 2023
              </Link>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Awards
