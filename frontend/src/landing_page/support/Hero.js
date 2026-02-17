import React from 'react';

function Hero() {
    return (
        <section 
            style={{ 
                background: "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)",
                padding: "2rem",
                minHeight: "400px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
            }} 
        >
            <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", color: "white" }}>
                
                {/* Header with Support Portal and Track Tickets */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "18px", fontWeight: "500", marginBottom: 0 }}>Support Portal</h2>
                    <a href="" style={{ fontSize: "1rem", color: "white", textDecoration: "underline" }}>Track Tickets</a>
                </div>

                {/* Main Content */}
                <div style={{ display: "flex", gap: "3rem", alignItems: "flex-start" }}>
                    
                    {/* Left Section */}
                    <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "1.4rem", marginBottom: "1.5rem", lineHeight: "1.6" }}>
                            Search for an answer or browse help topics to create a ticket
                        </p>

                        {/* Search Input */}
                        <input 
                            type="text"
                            placeholder="Eg: how do i activate F&O, why is my order getting rejected.." 
                            style={{ 
                                padding: "0.75rem 1rem", 
                                width: "100%", 
                                fontSize: "0.9rem", 
                                borderRadius: "6px",
                                border: "none",
                                marginBottom: "1.5rem"
                            }}
                        />

                        {/* Links */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                            <div>
                                <a href="" style={{ fontSize: "0.95rem", color: "white", textDecoration: "underline", marginRight: "2rem" }}>Track account opening</a>
                                <a href="" style={{ fontSize: "0.95rem", color: "white", textDecoration: "underline", marginRight: "2rem" }}>Track segment activation</a>
                                <a href="" style={{ fontSize: "0.95rem", color: "white", textDecoration: "underline" }}>Intraday margins</a>
                            </div>
                            <a href="" style={{ fontSize: "0.95rem", color: "white", textDecoration: "underline" }}>Kite user manual</a>
                        </div>
                    </div>
                    <div className='col-1'></div>
                    {/* Right Section - Featured */}
                    <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: "1.3rem", fontWeight: "600", marginBottom: "1.2rem" }}>Featured</h3>
                        <ol style={{ paddingLeft: "1.5rem", lineHeight: "1.8" }}>
                            <li style={{ fontSize: "0.95rem", marginBottom: "0.8rem" }}>
                                <a href="" style={{ color: "white", textDecoration: "underline" }}>Current Takeovers and Delisting – January 2024</a>
                            </li>
                            <li style={{ fontSize: "0.95rem" }}>
                                <a href="" style={{ color: "white", textDecoration: "underline" }}>Latest Intraday leverages – MIS & CO</a>
                            </li>
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;