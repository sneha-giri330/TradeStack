import React from 'react';

function Footer() {
    return (
        <div className='container-fluid border-top bg-light'>
            <div className='row p-3 mb-3 mt-4' style={{marginLeft:"12rem", padding:"2rem"}}>
                <div className='col '>
                    <img src='media/images/logo.png' alt='logo' style={{width:"70%"}}/>
                    <p className='mt-4 bold fs-6'>© 2010 - 2025, Zerodha Broking Ltd.<br/>All rights reserved.</p>
                    <div className='col pb-2'>
                    <i class=" fa-brands fa-x-twitter" style={{ fontSize:"23px",padding:"14px"}}></i>
                    <i class="fa-brands fa-facebook-f" style={{ fontSize:"23px",paddingLeft:"20px"}}></i>
                    <i class=" fa-brands fa-instagram" style={{ fontSize:"23px",paddingLeft:"20px"}}></i>
                    <i class="fa-brands fa-linkedin-in" style={{ fontSize:"23px",paddingLeft:"25px"}}></i>
                    </div>
                    <div className='col pt-0'>
                    <i class ="fa-brands fa-youtube" style={{ fontSize:"23px",padding:"14px"}}></i>
                    <i class= "fa-brands fa-whatsapp" style={{ fontSize:"23px",paddingLeft:"20px"}}></i>
                    <i class= "fa-brands fa-telegram" style={{ fontSize:"23px",paddingLeft:"20px"}}></i>
                    </div>
                </div>
                <div className='col'>
                    <h5 className='mb-4'>Company</h5>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >About</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Products</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Pricing</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Referral programme</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Careers</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Zerodha.tech</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Open source</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Press & media</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Zerodha Cares (CSR)</a><br/>
                </div>
                <div className='col'>
                    <h5 className='mb-3'>Support</h5>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Contact us</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Support portal</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Z-Connect blog</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >List of charges</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Downloads & resources</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Videos</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Market overview</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >How to file a complaint?</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Status of your complaints</a><br/>
                </div>
                <div className='col'>
                    <h5 className='mb-3'>Account</h5>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Open an account</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >Products</a><br/>
                    <a href='#' className='text-muted fs-6'style={{textDecoration:"none", marginBottom:"10px", display: "inline-block", fontWeight:"480"}} >60 Days Challenge</a><br/>
                </div>
            </div>
            <div className='column text-muted' style={{marginLeft:"11rem",marginRight:"9rem", padding:"2rem", fontSize:"11px"}} >
                Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001 – SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a href="#" style={{textDecoration:"none"}}>complaints@zerodha.com</a>, for DP related to <a href="#" style={{textDecoration:"none"}}>dp@zerodha.com</a>. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
                <br/>
                <br/>
                Procedure to file a complaint on <a href="#" style={{textDecoration:"none"}}>SEBI SCORES</a>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances
                <a href="#" style={{textDecoration:"none"}}>Smart Online Dispute Resolution </a>|<a href="#" style={{textDecoration:"none"}}> Grievances Redressal Mechanism</a>
                <br/>
                <br/>
                Investments in securities market are subject to market risks; read all the related documents carefully before investing.
                <br/>
                <br/>
                Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
                <br/>
                <br/>
                "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please <a href="#" style={{textDecoration:"none"}}>create a ticket here</a>.
            </div>
            <div style={{marginLeft:"16rem", marginRight:"13rem", padding:"2rem", display:"flex", justifyContent:"center", gap:"2rem", alignItems:"center", flexWrap:"nowrap"}}>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>NSE</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>BSE</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>MCX</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>Terms & conditions</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>Policies & procedures</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>Privacy policy</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>Disclosure</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>For investor's attention</a>
                <a href="#" style={{fontSize:"14px", textDecoration:"none", color:"#666", fontWeight:"500", whiteSpace:"nowrap"}}>Investor charter</a>
            </div>
        </div>
     );
}

export default Footer;


<a href="#"></a>