import React from 'react';

function CreateTicket() {
    return (
        <div className='container me-0 mt-3' style={{ padding: "1.5rem" }}>
            <h4 style={{ marginBottom: "2.5rem", fontWeight: "600", color: "#333" }}>
                To create a ticket, select a relevant topic
            </h4>

            <div className="row" style={{ paddingTop: "1rem", paddingBottom: "2rem", lineHeight: "1.6" }}>
                <div className='col-md-4' style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.8rem" }}>
                        <i className="fa-solid fa-circle-plus" style={{ marginRight: "0.5rem" }}></i>Account Opening
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Resident individual</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Minor</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Non Resident Indian (NRI)</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Company, Partnership, HUF and LLP</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Glossary</a>
                    </p>
                </div>

                <div className='col-md-4' style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.8rem" }}>
                        <i className="fa-solid fa-user" style={{ marginRight: "0.5rem" }}></i>Your Zerodha Account
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Your Profile</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Account modification</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Client Master Report (CMR) and Depository Participant (DP)</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Nomination</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Transfer and conversion of securities</a>
                    </p>
                </div>

                <div className='col-md-4' style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.8rem" }}>
                        <i className="fa-solid fa-chart-simple" style={{ marginRight: "0.5rem" }}></i>Kite
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>IPO</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Trading FAQs</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Charts and orders</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Alerts and Nudges</a>
                    </p>
                </div>
            </div>

            <div className="row" style={{ paddingTop: "1rem", paddingBottom: "2rem", lineHeight: "1.6" }}>
                <div className='col-md-4' style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.8rem" }}>
                        <i className="fa-solid fa-wallet" style={{ marginRight: "0.5rem" }}></i>Funds
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Add money</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Withdraw money</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Add bank accounts</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>eMandates</a>
                    </p>
                </div>

                <div className='col-md-4' style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.8rem" }}>
                        <i className="fa-solid fa-chart-pie" style={{ marginRight: "0.5rem" }}></i>Console
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Portfolio</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Corporate actions</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Funds statement</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Profile</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Segments</a>
                    </p>
                </div>

                <div className='col-md-4' style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.8rem" }}>
                        <i className="fa-solid fa-circle-notch" style={{ marginRight: "0.5rem" }}></i>Coin
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Understanding mutual funds and Coin</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Coin web</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Coin app</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>Transactions and reports</a>
                    </p>
                    <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                        <a href='' style={{ textDecoration: "none", color: "#0d6efd" }}>National Pension Scheme (NPS)</a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;