
function Education() {
    return (
        <div className='container' style={{marginLeft:"1rem", }} >
            <div className='row align-items-center'>
                <div className="col-1"></div>
                <div className='col-5'>
                    <img src='media/images/education.svg' alt='education' style={{width:"90%" , marginBottom:"8rem"}}/>
                </div>

                <div className='col-md-6 mb-5'style={{paddingTop:"0" ,paddingLeft:"5rem"}} >
                    <h1 className='mb-4 fs-3 text-muted'>Free and open market education</h1>
                    <p className='text-muted' style={{fontSize: "16.5px"}} >Varsity, the largest online stock market education book in the world covering<br/>
                    everything from the basics to advanced trading.</p>
                    <a href='#'className='pb-5' style={{textDecoration:"none" ,fontSize: "16.5px"}} >Varsity <i class="fa-solid fa-arrow-right-long"></i></a>

                    <p className='text-muted mt-5' style={{fontSize: "16.5px"}} >TradingQ&A, the most active trading and investment community in India for<br/>
                     all your market related queries.</p>
                    <a href='#' style={{textDecoration:"none", fontSize: "16.5px"}} >TradingQ&A <i class="fa-solid fa-arrow-right-long"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Education;