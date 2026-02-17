import React from 'react';

function RightSection({
    imageURL,
    productName,
    productDescription,
    learnMore,
    googlePlay,
    appStore,
  }) {
    return (
    <div style={{padding: "1.5rem 0.5rem"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", maxWidth: "1200px", margin: "0 auto", flexDirection: "row-reverse"}}>
            <div style={{flex: 1, display: "flex", justifyContent: "center"}}>
                <img src={imageURL} style={{maxWidth: "90%", height: "auto"}}/>
            </div>

            <div style={{flex: 1}}>
                <h1 style={{fontSize: "1.5rem", marginBottom: "0.75rem", fontWeight: "600"}}>{productName}</h1>
                <p style={{color: "#6c757d", fontSize: "0.85rem", marginBottom: "1rem", lineHeight: "1.4"}}>{productDescription}</p>
                <div style={{marginBottom: "0.8rem"}}>
                    <a href={learnMore} style={{textDecoration: "none", color: "#0d6efd", fontSize: "0.85rem", fontWeight: "500"}}>Learn More →</a>
                </div>
                <div style={{marginTop: "1rem", display: "flex", gap: "0.6rem", alignItems: "center"}}>
                    <a href={googlePlay}>
                        <img src="media/images/googlePlayBadge.svg" style={{width: "90px", height: "auto"}}/>
                    </a>
                    <a href={appStore}>
                        <img src="media/images/appstoreBadge.svg" style={{width: "90px", height: "auto"}}/>
                    </a>
                </div>
            </div>
        </div>
    </div>
);
}

export default RightSection;