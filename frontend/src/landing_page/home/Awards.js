function Awards() {
    return (
        <div className="container container-fluid px-5">
            <div className="row align-items-center">

                <div className="col-md-5 text-center ms-4">
                    <img src="media/images/largestBroker.svg" className='img-fluid mb-5'style={{ width: '85%' }}  alt="Largest Broker"/>
                </div>

                <div className="col-6 ms-4 mb-5">

                    <h1 className="fs-2 mt-2 mb-2">Largest stock broker in India</h1>
                    <p className='mb-4 fs-5 text-muted'>2+ million TradeStack clients contribute to over 15% of all retail
                    order volumes in India daily by trading and investing in:</p>

                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p className='fs-6 text-muted'>Futures and Options</p>
                                </li>
                                <li>
                                    <p className='fs-6 text-muted'>Commodity derivatives</p>
                                </li>
                                <li>
                                    <p className='fs-6 text-muted'>Currency derivatives</p>
                                </li>
                            </ul>
                        </div>
                        <div className='col-6 '>
                            <ul>
                                <li>
                                    <p className='fs-6 text-muted'>Stocks & IPOs</p>
                                </li>
                                <li>
                                    <p className='fs-6 text-muted'>Direct Mutual Funds</p>
                                </li>
                                <li>
                                    <p className='fs-6 text-muted'>Bonds and Govt. Securities</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' style={{width:"75%"}} className='ms-5 pt-4'/>
                </div>
            </div>
        </div>
     );
}

export default Awards;
