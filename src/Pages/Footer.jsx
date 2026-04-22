import React from 'react'
import logo from "../assets/Images/10Pearsl logo.png";
import { Link } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
    return (
        <div className="footer" style={{ height: "500px", width: "100%", backgroundColor: "black", marginTop: "6.2rem" }}>

            <div className="main" style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                <div className="child" style={{ height: "360px", width: "40%"}}>

                    <Link className="navbar-brand fw-bold" to="/">
                        <img
                            src={logo}
                            alt="Logo"
                            style={{
                                height: "115px",   // thoda bada
                                width: "auto",    // aspect ratio maintain ho
                                maxHeight: "140px",// navbar todne se roke
                                filter: "brightness(0) invert(1)",
                                marginLeft: "3rem",
                                marginTop: "3rem"
                            }}
                        />
                    </Link>
                    <div className="content" style={{ display: "flex", justifyContent: "center" }}>
                        <p style={{ margin: "auto", fontSize: "1.1rem", color: "white" }}>
                            10Pearls is an award-winning digital <br /> development company, helping businesses <br />with product design, development, and <br /> technology acceleration.
                        </p>

                    </div>

                </div>
                <div className="child" style={{ height: "360px", width: "30%", }}>

                    <div className="content" style={{ display: "flex", justifyContent: "center", gap: "2rem", alignItems: "center", marginTop: "6rem" }} >
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Company </p>
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Insights </p>
                    </div>

                    <div className="content" style={{ display: "flex", justifyContent: "center", gap: "2rem", alignItems: "center" }} >
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Services </p>
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Careers </p>
                    </div>

                    <div className="content" style={{ display: "flex", justifyContent: "center", gap: "2rem", alignItems: "center" }} >
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Industries </p>
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Contact </p>
                    </div>

                </div>
                <div className="child" style={{ height: "360px", width: "40%" }}>

 <div className="content" style={{ display: "flex", justifyContent: "center", gap: "2rem", alignItems: "center",marginTop:"6rem" }} >
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Saudia</p>
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Pakistan </p>
                    </div>


                     <div className="content" style={{ display: "flex", justifyContent: "center", gap: "2rem", alignItems: "center", }} >
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Turky </p>
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Bangladesh </p>
                    </div>



                     <div className="content" style={{ display: "flex", justifyContent: "center", gap: "2rem", alignItems: "center" }} >
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Colombia </p>
                        <p style={{ fontSize: "1.1rem", color: "white" }}>Costa Rica </p>
                    </div>






                </div>
                
            </div>
<div className="row mb-5">
<hr style={{color:"white",
    width:"90%",
    margin:"auto"
}}/>

</div>



<div className="foot ms-5" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
  <div style={{display:"flex",gap:"2rem"}}>
    <p style={{fontSize:"1rem",color:"white"}}>+1-703-935-1919</p>
    <p style={{fontSize:"1rem",color:"white"}}>info@10pearls.com</p>
    <FaFacebook style={{fontSize:"1.1rem", color:"white"}} />
    <FaXTwitter style={{fontSize:"1.1rem", color:"white"}} />
    <FaLinkedin style={{fontSize:"1.1rem", color:"white"}} />
  </div>

  <div className="privacy">
    <p style={{fontSize:"1.1rem",color:"white",marginRight:"3.8rem"}}>Privacy Policy</p>
  </div>
</div>




    
</div>

        
    )
}

export default Footer