import "./HomeCss/Hero.css";

function Hero() {
    return (
        <div className="container p-5 mb-4 pt-0">

            <div className="row text-center">
                <img src='media/images/homeHero.png' alt="Hero Image" className='hero-img'/>
                <h2 className='mb-3'>Invest In Everything</h2>
                <p className='mb-4 fs-5 '>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className='p-2 btn btn-primary fs-5 mt-3 mb-4' style={{width:"15%", margin:"0 auto", }}>Sign Up Now</button>
            </div>

        </div>
     );
}

export default Hero;

