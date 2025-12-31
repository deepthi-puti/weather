function showWeather(){
  let input =  document.getElementById("city");
  document.getElementById("cityName").innerText = input.value || "Unknown City";
//   console.log(input.value);
  getWeather(input.value);
    
}

async function getWeather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '1652ac8888msh2657ff0c767c0a7p19cbf4jsnd16f737e2f0f',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	// console.log(result.main.temp);
    displayTemp(result.main.temp);
} catch (error) {
	console.error(error.message);
}
}

function displayTemp(temp){
    let res = document.getElementById("main");
    res.innerHTML=` ${temp} &deg;C`
}