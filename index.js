const apiKey = "9b7e931e94cc241b24f0f5e883936651";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;

  if(city === ""){
    alert("Please enter city name");
    return;
  }

  getWeather(city);
});

async function getWeather(city){

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await fetch(url);
    console.log(response);

    if(!response.ok){
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log(data);

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText =
      `${data.main.temp}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText =
      data.main.humidity;

    document.getElementById("wind").innerText =
      data.wind.speed;

  }
  catch(error){
    alert(error.message);
  }
}