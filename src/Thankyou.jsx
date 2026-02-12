import { useState } from "react";
import "./App.css";
import { Route, Routes, Link, useNavigate } from "react-router-dom";
function Thankyou() {
    const navigate = useNavigate();
    return (
        <div className="d-flex justify-content-center align-items-center" style={{height:'90vh'}}>
            <div className="container text-center py-5">
                <h2 className="fw-semibold mb-3">
                    See It in Action 🚀
                </h2>
                <p className="text-muted mx-auto" style={{ maxWidth: 550 }}>
                    Want a full demo with your own invoice formats and
                    customized fields? We'd love to show you how it works.
                </p>
                <p className="text-muted mx-auto mt-3" style={{ maxWidth: 550 }}>
                    Our AI can adapt to different invoice layouts and
                    business needs.
                </p>
                {/* WhatsApp CTA */}
                <a
                    href="https://wa.me/919663794785?text=Hi,%20I%20would%20like%20a%20demo%20of%20your%20invoice%20data%20extraction%20solution."
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark mt-4"
                >
                    Request a Demo
                </a>
                <p className="text-muted small mt-4">
                    We usually respond within a few hours.
                </p>
                <p className="text-muted" style={{textDecoration:'underline',cursor:'pointer'}} onClick={()=>navigate('/')}>Go back to demo</p>
            </div>
        </div>

    );
}

export default Thankyou;
