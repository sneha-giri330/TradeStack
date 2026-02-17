import React from 'react';

function Hero() {
    return (
        <div className='container mt-1 mb-2' style={{ padding:"1rem" }} >
            <div className="row border-bottom m-4" style={{ paddingBottom: "3.5rem" , padding: "2rem" }}>
                <h1 className='text-center text-muted mb-4' style={{ fontSize: "35px"}}>Pricing</h1>

                <p className='text-center text-muted mb-1' style={{ fontSize: "17px" }} >List of all charges and taxes</p>

            </div>

            <div className="row mb-1 pb-3" style={{marginLeft:"4rem",marginRight:"4rem" }}>
                <div className="col-4 text-center pt-5" style={{padding:"5rem" }}>
                    <img
                        src="media\images\pricing0.svg"
                        alt="0"
                        style={{ width: "80%" }}
                    />
                    <h4>Free equity delivery</h4>
                    <p className="text-muted pt-2" style={{ fontSize: "14px" }}>
                    All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.
                    </p>
                </div>
                <div className="col-4 text-center pt-3" style={{padding:"3rem" ,marginTop:"2rem" }}>
                    <img
                        src="media\images\pricing2-eq.svg"
                        alt="20"
                        style={{ width: "60%" }}
                    />
                    <h4>Intraday and F&O trades</h4>
                    <p className="text-muted pt-2" style={{ fontSize: "14px" }}>
                    Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.
                    </p>
                </div>
                <div className="col-4 text-center pt-5" style={{padding:"5rem" }}>
                    <img
                        src="media\images\pricing0.svg"
                        alt="0"
                        style={{ width: "80%" }}
                    />
                    <h4>Free direct MF</h4>
                    <p className="text-muted pt-2" style={{ fontSize: "14px" }}>
                    All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Hero;