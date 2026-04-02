function getWeather() {

    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value.trim();
    const resultDiv = document.getElementById("result");

    if (!city) {
        alert("Enter city name");
        cityInput.focus();
        return;
    }

    // remove page scroll
    document.body.style.overflow = "hidden";

    // SHOW LOADING BOX
    resultDiv.innerHTML = `
        <div style="
            background:#5c607a;
            padding:20px;
            border-radius:12px;
            max-width:400px;
            margin:20px auto;
            text-align:center;
            box-shadow:0 0 15px #fff;
            font-family:'Poppins', sans-serif;
            color:white;
            font-size:18px;
        ">
            Loading weather data...
        </div>
    `;

    fetch("http://127.0.0.1:5000/weather?city=" + city)
        .then(response => {
            if (!response.ok) throw new Error("Server error");
            return response.json();
        })
        .then(data => {

            let icon = "sunny.png";
            let iconClass = "sunny-animation";

            const desc = data.description.toLowerCase();

            if (desc.includes("cloud")) { icon="cloudy.png"; iconClass="cloud-animation"; }
            else if (desc.includes("rain")) { icon="rainy.png"; iconClass="rain-animation"; }
            else if (desc.includes("snow")) { icon="snow.png"; iconClass="snow-animation"; }
            else if (desc.includes("storm")) { icon="storm.png"; iconClass="storm-animation"; }
            else if (desc.includes("mist") || desc.includes("fog")) { icon="mist.png"; iconClass="mist-animation"; }

            resultDiv.innerHTML = `
            <style>
                .value-box {
                    background:#5c607a;
                    padding:20px;
                    border-radius:12px;
                    font-size:20px;
                    display:flex;
                    justify-content:center;
                    align-items:center;
                    box-shadow:0 0 15px #fff;
                    font-weight:bold;
                    font-family:'Fredoka One', cursive;
                    transition: all 0.3s ease;
                }

                .value-box span.label { color:black; margin-right:5px; }

                .value-box:hover {
                    transform: scale(1.05);
                    box-shadow:0 0 25px #fff;
                }

                .fade-in {
                    animation: fadeIn 0.8s ease forwards;
                    opacity: 0;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px);}
                    to { opacity: 1; transform: translateY(0);}
                }
            </style>

            <div class="fade-in" style="
                background:#4a4e69;
                padding:30px;
                border-radius:20px;
                max-width:700px;
                margin:20px auto;
                text-align:center;
                font-family:Roboto, sans-serif;
                box-shadow:0 20px 50px rgba(0,0,0,0.7);
            ">

                <h2 style="
                    font-size:32px;
                    font-weight:bold;
                    margin-bottom:20px;
                    font-family:'Poppins', sans-serif;
                    color:white;
                ">
                    Current weather in 
                    <span style="
                        background: linear-gradient(90deg, #eb0f0f, #090909);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                    ">
                        "${data.city.toUpperCase()}"
                    </span>
                </h2>

                <img src="icons/${icon}" class="${iconClass}" style="width:90px;margin-bottom:25px;">

                <div style="
                    display:grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap:20px;
                ">

                    <div class="value-box">
                        <span class="label">Temperature:</span>
                        <span class="value" style="color:#FF6347;">${data.temperature}°C</span>
                    </div>

                    <div class="value-box">
                        <span class="label">Description:</span>
                        <span class="value" style="color:#00ff00;">${data.description}</span>
                    </div>

                    <div class="value-box">
                        <span class="label">Humidity:</span>
                        <span class="value" style="color:#FFFF00;">${data.humidity}%</span>
                    </div>

                    <div class="value-box">
                        <span class="label">Wind Speed:</span>
                        <span class="value" style="color:#4B0082;">${data.wind_speed}m/s</span>
                    </div>

                </div>

            </div>
            `;
        })
        .catch(error => {
            resultDiv.innerHTML = `
                <style>
                    .error-box {
                        background:#757A8D;
                        padding:25px;
                        border-radius:12px;
                        font-size:20px;
                        display:flex;
                        flex-direction:column;
                        justify-content:center;
                        align-items:center;
                        box-shadow:0 0 15px #fff;
                        font-weight:bold;
                        font-family:cursive;
                        max-width:500px;
                        margin:20px auto;
                        color:gold;
                        transition: all 0.3s ease;
                        gap:15px;
                    }

                    .error-box:hover {
                        transform: scale(1.05);
                        box-shadow:0 0 25px #fff;
                    }

                    .retry-btn {
                        background:black;
                        color:white;
                        border:none;
                        padding:10px 20px;
                        border-radius:8px;
                        font-size:16px;
                        font-weight:bold;
                        cursor:pointer;
                        transition:0.3s;
                        font-family:'Poppins', sans-serif;
                    }

                    .retry-btn:hover {
                        background:maroon;
                        transform: scale(1.1);
                    }
                </style>

                <div class="error-box">
                    <div>Unable to fetch weather data</div>
                    <button class="retry-btn" onclick="retryWeather()">Retry</button>
                </div>
            `;
        });
}


// RETRY FUNCTION WITH FULL RESET (CLEAR INPUT + CURSOR AT START)
function retryWeather() {
    const cityInput = document.getElementById("cityInput");
    const resultDiv = document.getElementById("result");

    // Clear the result/error/loading box
    resultDiv.innerHTML = "";

    //  Clear the input completely
    cityInput.value = "";

    //  Focus cursor at start
    cityInput.focus();

    //  Restore page scroll
    document.body.style.overflow = "auto";
}
