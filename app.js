const API_KEY = "fd1c3ac0b65692c3ae2bb78eb524be77";

let suhu = document.getElementById('temperature');
let history = []

const btnSearch = document.getElementById("btnSearch");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

// Fungsi Utama
async function getWeatherData(city) {
    // URL API OpenWeather (menggunakan units=metric agar suhu dalam Celsius)
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=id`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error("Kota tidak ditemukan atau API Key belum aktif.");
    }
    
    const data = await response.json();
    
    // Sesuaikan format data API dengan kebutuhan UI kita
    return {
        temp: Math.round(data.main.temp), // Membulatkan suhu
        condition: `${data.weather[0].description} ${getEmoji(data.weather[0].main)}`
    };
}

btnSearch.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return alert("Ketik nama kota dulu, Bro!");

    history.push(city);
    console.log("History Pencarian:", history);

    // UI State: Loading
    weatherResult.classList.add("hidden");
    document.getElementById("loader").classList.remove("hidden");

    try {
        const data = await getWeatherData(city);
        
        // Update UI dengan data yang didapat
        document.getElementById("cityName").innerText = city;
        document.getElementById("temperature").innerText = `${data.temp}°C`;
        document.getElementById("condition").innerText = data.condition;
        
        weatherResult.classList.remove("hidden");

        if (data.temp > 30) {
            suhu.style.color = "red";
        }else if (data.temp < 20) {
            suhu.style.color = "blue";
        }

        cityInput.value = "";
    } catch (error) {
        alert(error.message);
    } finally {
        document.getElementById("loader").classList.add("hidden");
    }
});

function getEmoji(main) {
    const emojis = {
        "Clear": "☀️",
        "Clouds": "☁️",
        "Rain": "🌧️",
        "Thunderstorm": "⛈️",
        "Drizzle": "🌦️",
        "Snow": "❄️"
    };
    return emojis[main] || "🌡️";
}