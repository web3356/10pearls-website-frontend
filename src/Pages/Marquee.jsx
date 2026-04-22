import React from 'react';
import imge1 from '../assets/Images/1.jpg';      
import imge2 from '../assets/Images/2.jpg';      
import imge3 from '../assets/Images/3.jpg';      
import imge4 from '../assets/Images/4.jpg';      

function Marquee() {
  return (
    <div style={{ overflow: "hidden", whiteSpace: "nowrap", width: "100%", backgroundColor: "black" }}>
      <div
        style={{
          display: "inline-block",
          animation: "marquee 5s linear infinite",
        }}
      >
        <img src={imge1} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />
        <img src={imge2} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />
        <img src={imge3} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />
        <img src={imge4} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />

      
        <img src={imge1} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />
        <img src={imge2} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />
        <img src={imge3} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />
        <img src={imge4} alt="" style={{ width: "50%", height: "340px", display: "inline-block" }} />
      </div>

      {/* Inline keyframes */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0);}
            100% { transform: translateX(-50%);}
          }
        `}
      </style>
    </div>
  );
}

export default Marquee;
