function Pricing() {
    return (
        <div className="container m-5 p-5 mb-0" style={{paddingBottom: "10rem"}}>
            <div className="row" style={{ alignItems: "center" }}>
                <div className="col-1"></div>
                <div className="col-4">
                    <h2 className='mb-3'>Unbeatable pricing</h2>
                    
                    <p className='text-muted' style={{  fontSize:"1.12rem"}}>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>

                     <a href="/pricing" style={{ display: "inline-block", marginTop: "8px", color: "#0d6efd", textDecoration: "none" }}>See pricing →</a>
                </div>

                <div className="col-7">

                    <div className="row" style={{ textAlign: "center", rowGap: "1.5rem" }}>
                        <div className="col">
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <img src="media/images/pricing0.svg" alt="pricing0" style={{ width: "55%" }} />
                                <div style={{ fontSize: "0.75rem", color: "#6c757d" }}>
                                Free account opening
                                </div>
                            </div>
                            </div>

                            <div className="col">
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <img src="media/images/pricing1-eq.svg" alt="pricing1" style={{ width: "55%" }} />
                                <div style={{ fontSize: "0.75rem", color: "#6c757d" }}>
                                Free equity delivery and direct mutual funds
                                </div>
                            </div>
                            </div>

                            <div className="col">
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <img src="media/images/pricing2-eq.svg" alt="pricing2" style={{ width: "55%" }} />
                                <div style={{ fontSize: "0.75rem", color: "#6c757d" }}>
                                Intraday and F&O
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;