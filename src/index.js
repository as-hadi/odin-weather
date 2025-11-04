import './style.css';
const btn = document.getElementById('btn');
const input = document.getElementById('input');
const result = document.getElementById('result');
const result2 = document.getElementById('result2');
const apiKey = "e5cc65d720f83726d0482d3cfcb9c3db";

btn.addEventListener('click', async () => {
  const city = input.value.trim();
  if (!city) return alert("Enter city's name!");

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`);
    const data = await res.json();
    const res2 = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=BV9652986PWMU3SYM2RYJM757&contentType=json`);
    const data2 = await res2.json();
    

    if (data.main) {
      result.innerHTML = `
        <h3>${data.name}</h3>
        <p>Weather: ${data.weather[0].description}
        <p>Temp: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
      `;
      
    } else {
      result.textContent = data.message || "Weather cannot be displayed";
    }

    if (data2.days && data2.days.length > 0) {
      const today = data2.days[0];
      result2.innerHTML = `
        <h3>${data2.resolvedAddress}</h3>
        <p>${today.conditions}</p>
        <p>Temp: ${today.temp}°C, Max: ${today.tempmax}°C, Min: ${today.tempmin}°C</p>
        <p>Humidity: ${today.humidity}%</p>
      `;
    } else {
      result2.textContent = data.message || "Weather cannot be displayed";
    }
    

  } catch (err) {
    result.textContent = "Error: " + err;
    result2.textContent = "Error: " + err;
  }
})

