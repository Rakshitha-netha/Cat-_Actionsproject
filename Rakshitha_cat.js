function Switchon() {
    document.getElementById("bulbimage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
    document.getElementById("catimage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
    document.getElementById("status").textContent = "Switched ON";
    document.getElementById("oncolor").style.backgroundColor = "gray";
    document.getElementById("offcolor").style.backgroundColor = "red";
}

function Switchoff() {
    document.getElementById("bulbimage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
    document.getElementById("catimage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
    document.getElementById("status").textContent = "Switched OFF";
    document.getElementById("oncolor").style.backgroundColor = "green";
    document.getElementById("offcolor").style.backgroundColor = "gray";

}