import React from 'react';
import { Link } from 'react-router-dom';
import img1 from "../assets/Images/1.jpg";
import img2 from "../assets/Images/2.jpg";
import img3 from "../assets/Images/3.jpg";
import img4 from "../assets/Images/4.jpg";

function Insights() {
  return (
    <div
      className="container-fluid"
      style={{ backgroundColor: "#F3F5F7", padding: "2rem", height: "700px", overflowX: "hidden" }}
    >
      <h1 className="pt-5 ms-3 fw-bold">Insights</h1>

      <div
        id="insightsCarousel"
        className="carousel slide mt-4"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active">
            <div className="row">
              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img1} className="card-img-top" alt="Slide 1" style={{ height: "278px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">Health Tech</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>What is Nearshore Software Outsourcing?</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img2} className="card-img-top" alt="Slide 2" style={{ height: "300px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">AI & Robotics</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>Generative AI for Automation</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img3} className="card-img-top" alt="Slide 3" style={{ height: "300px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">Cloud Computing</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>Cloud AI Solutions</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img4} className="card-img-top" alt="Slide 4" style={{ height: "300px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">Software Dev</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>AI for Dev Teams</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <div className="row">
              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img2} className="card-img-top" alt="Slide 5" style={{ height: "278px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">Cyber Security</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>Next-Gen Security with AI</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img3} className="card-img-top" alt="Slide 6" style={{ height: "300px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">Data Science</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>Big Data & Analytics</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img4} className="card-img-top" alt="Slide 7" style={{ height: "300px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">FinTech</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>AI in Financial Markets</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card mb-3">
                  <img src={img1} className="card-img-top" alt="Slide 8" style={{ height: "300px" }} />
                  <div className="card-body" style={{ backgroundColor: "black" }}>
                    <p className="card-text text-white">IoT</p>
                    <h5 className="card-title" style={{ color: "yellow" }}>Connected Devices</h5>
                    <Link to="/" style={{ color: "white", float: "right" }}>Read more</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#insightsCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            style={{ backgroundColor: "#B1B2B2", borderRadius: "50%", width: "40px", height: "40px" }}
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#insightsCarousel"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            style={{ backgroundColor: "#B1B2B2", borderRadius: "50%", width: "40px", height: "40px" }}
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Insights;
