import React from 'react';
function Hero() {
    return (
        <div className="container pt-3 border-bottom"  style={{paddingBottom:"6rem"}}>
                <h1 className='text-center text-muted mb-2' style={{margin:"5rem",fontSize:"30px"}}>TradeStack Products</h1>

                <p className='text-center text-muted mb-3 mt-3' style={{fontSize:"20px"}} >Sleek, modern, and intuitive trading platforms</p>
                
                <p className='text-center fs-6 text-muted mb-2 pt-2'>Check out our <a href="#" style={{textDecoration:"none"}}>investment offerings →</a></p>
        </div>
     );
}

export default Hero;