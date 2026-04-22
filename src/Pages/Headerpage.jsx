import React from 'react'
import img1 from "../assets/Images/head-img1.jpeg"


function Headerpage() {
  return (
    <>
      <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel" style={{ width: "100%",height:""}}>


        <div className="carousel-inner" style={{ height: "430px" }}>
          {/* First Slide (active) */}
          <div
            className="carousel-item active"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",

            }}
          >
            <div
              className="child"
              style={{ height: "430px", width: "70%", backgroundColor: "black" }}
            >

              <div className="content">
                <div className="heading ms-5">
                  <h1 className="fw-bold" style={{ fontSize: "4rem", fontFamily: "Montserrat-Bold", color: "white" }}>Engineering Partner</h1>
                  <h2 style={{ fontSize: "2rem", fontFamily: "Cursive", color: "yellow" }}>Helping business unlock their true potential</h2>
                  <div
                    className="list"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignContent: "center",
                      marginRight: "15rem",
                    }}
                  >
                    <ul
                      style={{
                        display: "flex",
                        gap: "11px",
                        fontSize: "20px",
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        color: "white"
                      }}
                    >
                      <li>Project Development</li>
                      <li>Digital Transformation</li>
                      <li>Agile Teams</li>
                    </ul>
                  </div>


                  <div className="btn me-5" style={{ marginTop: "6rem", }}>

                    <button
                      className="btn btn-outline-success me-5"
                      style={{ padding: "10px 12px", fontWeight: "700", color: "white", fontSize: "1rem", width: "10rem", border: "1px solid white" }}
                    >
                      Let's Connect
                    </button>
                  </div>
                  <div className="expertise mt-5 "  >
                    <h1 style={{ fontSize: "3rem", fontFamily: "Montserrat-Bold", color: "white" }}>Our Expertise</h1>
                  </div>
                </div>
              </div>


            </div>
            <div
              className="child"
              style={{ height: "430px", width: "50%", backgroundColor: "red" }}
            >
              <img
                src={img1}
                alt="example"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />


            </div>
          </div>
          <div
            className="carousel-item active"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",

            }}
          >
            <div
              className="child"
              style={{ height: "430px", width: "70%", backgroundColor: "black" }}
            >

              <div className="content">
                <div className="heading ms-5">
                  <h1 className="fw-bold" style={{ fontSize: "4rem", fontFamily: "Montserrat-Bold", color: "white" }}>Engineering Partner</h1>
                  <h2 style={{ fontSize: "2rem", fontFamily: "Cursive", color: "yellow" }}>Helping business unlock their true potential</h2>
                  <div
                    className="list"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignContent: "center",
                      marginRight: "15rem",
                    }}
                  >
                    <ul
                      style={{
                        display: "flex",
                        gap: "11px",
                        fontSize: "20px",
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        color: "white"
                      }}
                    >
                      <li>Project Development</li>
                      <li>Digital Transformation</li>
                      <li>Agile Teams</li>
                    </ul>
                  </div>


                  <div className="btn me-5" style={{ marginTop: "6rem", }}>

                    <button
                      className="btn btn-outline-success me-5"
                      style={{ padding: "10px 12px", fontWeight: "700", color: "white", fontSize: "1rem", width: "10rem", border: "1px solid white" }}
                    >
                      Let's Connect
                    </button>
                  </div>
                  <div className="expertise mt-5 "  >
                    <h1 style={{ fontSize: "3rem", fontFamily: "Montserrat-Bold", color: "white" }}>Our Expertise</h1>
                  </div>
                </div>
              </div>


            </div>
            <div
              className="child"
              style={{ height: "430px", width: "50%", backgroundColor: "red" }}
            >
              <img
                src={img1}
                alt="example"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />


            </div>
          </div>


          <div
            className="carousel-item active"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",

            }}
          >
            <div
              className="child"
              style={{ height: "430px", width: "70%", backgroundColor: "black" }}
            >

              <div className="content">
                <div className="heading ms-5">
                  <h1 className="fw-bold" style={{ fontSize: "4rem", fontFamily: "Montserrat-Bold", color: "white" }}>Engineering Partner</h1>
                  <h2 style={{ fontSize: "2rem", fontFamily: "Cursive", color: "yellow" }}>Helping business unlock their true potential</h2>
                  <div
                    className="list"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignContent: "center",
                      marginRight: "15rem",
                    }}
                  >
                    <ul
                      style={{
                        display: "flex",
                        gap: "11px",
                        fontSize: "20px",
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        color: "white"
                      }}
                    >
                      <li>Project Development</li>
                      <li>Digital Transformation</li>
                      <li>Agile Teams</li>
                    </ul>
                  </div>


                  <div className="btn me-5" style={{ marginTop: "6rem", }}>

                    <button
                      className="btn btn-outline-warning me-5"
                      style={{ padding: "10px 12px", fontWeight: "700", color: "white", fontSize: "1rem", width: "10rem", border: "1px solid white" }}
                    >
                      Let's Connect
                    </button>
                  </div>
                  <div className="expertise mt-3 "  >
                    <h1 style={{ fontSize: "3rem", fontFamily: "Montserrat-Bold", color: "white" }}>Our Expertise</h1>
                  </div>
                </div>
              </div>


            </div>
            <div
              className="child"
              style={{ height: "430px", width: "50%", backgroundColor: "red" }}
            >
              <img
                src={img1}
                alt="example"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />


            </div>
          </div>







        </div>







        {/* Previous button */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
          style={{ marginLeft: "-3rem" }}

        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        {/* Next button */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

    





    </>
  )
}

export default Headerpage









