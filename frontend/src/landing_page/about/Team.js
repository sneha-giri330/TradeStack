import React from 'react';
import { Link } from 'react-router-dom';

function Team() {
    return (
        <div className='container'>
            <div className='row'>
                <h1 className='text-center pb-5' style={{marginLeft:"1rem",marginTop:"1rem", marginBottom:"1rem", fontSize:"1.75rem"}}>
                People</h1>
            </div>
            <div className='row  ms-4'>
                <div className="col-1"></div>
                <div className='col-5 mb-5 text-center'>
                    <img src='media/images/CEO.png' alt='CEO' style={{borderRadius:"50%", width:"250px", height:"250px", objectFit:"cover", marginBottom:"2rem", marginTop:"1rem", border:"2px solid black"}}/>
                    <br/>
                    <h4 className='text-muted'>John Doe</h4>
                    <p className='text-muted fs-6 pt-0 mt-0'>Founder, CEO</p>
                </div>
                <div className='col-5'  style={{ marginBottom:"4rem", textAlign:"left", fontSize:"16.5px", lineHeight:"38px",fontWeight:"400"}}>
                    <p className='text-muted'>
                        Bootstrapped and founded TradeStack in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, TradeStack has changed the landscape of the Indian broking industry.
                    </p>
                    <p className='text-muted'>
                        He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
                    </p>
                    <p className='text-muted'>
                        Playing basketball is his zen.
                    </p>
                    <p className='text-muted'>
                    Connect on <a href="#" style={{textDecoration:"none"}}>Homepage</a> / <a href="#" style={{textDecoration:"none"}}>TradingQnA</a> / <a href="#" style={{textDecoration:"none"}}>Twitter</a>
                    </p>
                </div>
                <div className="col-1"></div>
            </div>
        </div>
     );
}

export default Team;