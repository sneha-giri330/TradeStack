import React from "react";

function Universe() {
  return (
    <div className="container">
      <div className="row">
            <h1
            className="text-center text-muted mb-2"
            style={{ margin: "5rem", fontSize: "28px", paddingRight: "12rem" }}
            >
            The Zerodha Universe
            </h1>

            <p
            className="text-center mb-3 mt-4"
            style={{ fontSize: "18px"}}
            >
            Extend your trading and investment experience even further with our
            partner platforms
            </p>
      </div>
      <div className="row mt-3 mb-3">
      <div className="col-1"></div>
            <div className="col-3 px-5 py-3 text-center">
            <img
                src="media/images/zerodhaFundhouse.png"
                alt="zerodhaFundhouse"
                style={{ width: "50%" }}
            />
            <p className="text-muted pt-4" style={{ fontSize: "14px" }}>
                Our asset management venture that is creating simple and transparent
                index funds to help you save for your goals.
            </p>
            </div>
            <div className="col-4 px-5 py-3 text-center">
            <img
                src="media\images\sensibullLogo.svg"
                alt="sensibullLogo"
                style={{ width: "40%" }}
            />
            <p className="text-muted pt-5" style={{ fontSize: "14px" }}>
                Options trading platform that lets you <br/>create strategies, analyze
                positions, and examine data points like open interest, FII/DII, and
                more.
            </p>
            </div>
            <div className="col-3 px-5 py-3 text-center">
            <img
                src="media\images\tijoriLogo.svg"
                alt="tijori"
                style={{ width: "45%" }}
            />
            <p className="text-muted pt-4" style={{ fontSize: "14px" }}>
                Investment research platform that offers detailed insights on
                stocks, sectors, supply chains, and more.
            </p>
            </div>
            <div className="col-1"></div>
        </div>
        <div className="row mt-3">
            <div className="col-1"></div>
            <div className="col-3 px-5 py-3 text-center">
            <img
                src="media\images\streakLogo.png"
                alt="streak"
                style={{ width: "50%" }}
            />
            <p className="text-muted pt-4" style={{ fontSize: "14px" , paddingBottom:"0"}}>
                Systematic trading platform that allows you to create and backtest
                strategies without coding.
            </p>
            </div>
            <div className="col-4 px-5 py-3 text-center">
            <img
                src="media\images\smallcaseLogo.png"
                alt="smallcase"
                style={{ width: "50%" }}
            />
            <p className="text-muted pt-4" style={{ fontSize: "14px" , paddingBottom:"0"}}>
                Thematic investing platform that helps you <br/>invest in diversified
                baskets of <br/>stocks on ETFs.
            </p>
            </div>
            <div className="col-3 px-5 py-3 text-center">
            <img
                src="media\images\dittoLogo.png"
                alt="ditto"
                style={{ width: "35%", marginBottom:"1.5rem" }}
            />
            <p className="text-muted pt-4" style={{ fontSize: "14px" , paddingBottom:"0"}}>
                Personalized advice on life and health insurance. No spam and no
                mis-selling.
            </p>
            </div>
            <div className="col-1"></div>
      </div>

         <button className='p-2 btn btn-primary fs-5 mt-3' style={{width:"20%", margin:"0 auto",marginLeft:"32rem", marginBottom:"5rem"}}>Sign Up Now</button>

    </div>
  );
}

export default Universe;
