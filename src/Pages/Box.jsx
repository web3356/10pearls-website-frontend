import React from 'react'
import { MdSecurity } from "react-icons/md";

function Box() {
    return (
        <>
            <div
                className="box"
                style={{
                    minHeight: "700px",   // 👈 fixed height ke bajaye minHeight use karo
                    width: "100%",
                    backgroundColor: "black",
                    marginTop: "6rem",
                    padding: "2rem"
                }}
            >
                <div
                    className="content"
                    style={{ display: "flex", gap: "8px", marginLeft: "2rem" }}
                >
                    <h1 style={{ color: "white", marginTop: "6.5rem" }}>Your unfair</h1>
                    <h1 style={{ color: "yellow", marginTop: "6.5rem" }}>advantage</h1>
                </div>

                <div
                    className="advantage mt-5"
                    style={{ fontSize: "1.4rem", color: "white", marginLeft: "2rem" }}
                >
                    <div className="row">
                        <div className="col-md-4">
                            <MdSecurity size={40} color="#FFD700" />
                            <h2>AI experts</h2>
                            <p>
                                From concept to production, our AI Launchpad accelerates
                                innovation, taking your idea to proof of concept in 90 days.
                            </p>
                        </div>
                        <div className="col-md-4">
                            <MdSecurity size={40} color="#FFD700" />
                            <h2>AI experts</h2>
                            <p>
                                From concept to production, our AI Launchpad accelerates
                                innovation, taking your idea to proof of concept in 90 days.
                            </p>
                        </div>
                        <div className="col-md-4">
                            <MdSecurity size={40} color="#FFD700" />
                            <h2>AI experts</h2>
                            <p>
                                From concept to production, our AI Launchpad accelerates
                                innovation, taking your idea to proof of concept in 90 days.
                            </p>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-md-4">
                            <MdSecurity size={40} color="#FFD700" />
                            <h2>AI experts</h2>
                            <p>
                                From concept to production, our AI Launchpad accelerates
                                innovation, taking your idea to proof of concept in 90 days.
                            </p>
                        </div>
                        <div className="col-md-4">
                            <MdSecurity size={40} color="#FFD700" />
                            <h2>AI experts</h2>
                            <p>
                                From concept to production, our AI Launchpad accelerates
                                innovation, taking your idea to proof of concept in 90 days.
                            </p>
                        </div>
                        <div className="col-md-4">
                            <MdSecurity size={40} color="#FFD700" />
                            <h2>AI experts</h2>
                            <p>
                                From concept to production, our AI Launchpad accelerates
                                innovation, taking your idea to proof of concept in 90 days.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Box;
