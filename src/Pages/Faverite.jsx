import React from 'react'
import girl from "../assets/Images/Girl.jpg"
import { HiOutlineComputerDesktop } from "react-icons/hi2";
function Faverite() {
  return (
    <>
    <div className="main mt-5">
<h1 className='fw-bold' style={{marginLeft:"2.7rem"}}>Let's talk</h1>

<div className="data" style={{display:"flex",justifyContent:"center",gap:""}}>
<div className="child mt-4" style={{height:"550px",width:"48%"}}>

<img src={girl} alt="" style={{height:"520px",width:"35rem"}} className='ms-4 ' />


</div>
<div className="child mt-4" style={{height:"550px",width:"48%"}}>

<div className="baby" style={{display:"flex",gap:"2rem"}}>
<HiOutlineComputerDesktop size={40} color="#FFD700" />
<h2>Hop on a discovery call</h2>
</div>
<p className='' style={{marginLeft:"4.5rem",fontSize:"1.1rem"}}>Let's start by understanding your business. In our initial conversation,<br /> we'll explore your team setup, project goals, timeline, budget, and <br />  required expertise to see how we can align.</p>


<div className="baby mt-5" style={{display:"flex",gap:"2rem",fontSize:"10px"}}>
<HiOutlineComputerDesktop size={40} color="#FFD700" />
<h2>Identify the right solution together</h2>
</div>
<p className='' style={{marginLeft:"4.5rem",fontSize:"1.1rem"}}>We'll shape the project plan, figure out the best way to collaborate,  and <br /> select the perfect team to get things moving.</p>


<div className=" mt-5" style={{display:"flex",gap:"2rem"}}>
<HiOutlineComputerDesktop size={40} color="#FFD700" />
<h2>Get started and accelerate fast</h2>
</div>
<p className='' style={{marginLeft:"4.5rem",fontSize:"1.1rem"}}>Once we've got the plan in place, we'll dive in. You'll get regular <br /> updates, and we'll keep things flexible, adjusting as we go to tailor to <br /> your needs.</p>

<div className="btn" style={{display:"flex",justifyContent:"center"}}>
    <button className="btn btn-outline-warning mt-4" style={{height:"50px",width:"150px",color:"black"}}>Let' Connect</button>
</div>
</div>






</div>






    </div>
    </>
  )
}

export default Faverite