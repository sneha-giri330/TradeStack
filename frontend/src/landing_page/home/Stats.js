function Stats() {
    return (
        <div className='container'>
            <div className='row mt-2 p-4 ms-3'>
                <div className='colLeft col-5 p-3'>
                    <h1 className='mb-5 fs-3 text-muted'>Trust with confidence</h1>

                    <h2 className='fs-4 text-muted'>Customer-first always</h2>
                    <p className='fs-6 text-muted'>That's why 1.6+ crore customers trust TradeStack with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

                    <h2 className='fs-4 text-muted'>No spam or gimmicks</h2>
                    <p className='fs-6 text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a>Our philosophies.</a></p>

                    <h2 className='fs-4 text-muted'>The TradeStack universe</h2>
                    <p className='fs-6 text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    <h2 className='fs-4 text-muted'>Do better with money</h2>
                    <p className='fs-6 text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                </div>
                <div className='colRight col-7 align-items-center d-flex flex-column p-3'>
                    <img src='media/images/ecosystem.png' alt='Ecosystem' style={{width:"70%"}}/>
                    <div className='text-center mt-3 me-2'>
                        <a href='' className='ms-5 fs-6' style={{textDecoration:"none"}}>Explore our products<i class="fa-solid fa-arrow-right-long"></i></a>
                        <a href='' className='ms-5 fs-6' style={{textDecoration:"none"}}>Try Kite demo <i class="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center" , marginTop:"15px"}}>
                <img src="media/images/pressLogos.png" alt="pressLogos" style={{ width: "60%" }} />
            </div>

        </div>
     );
}

export default Stats;