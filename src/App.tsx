import axios from "axios";
import { useEffect, useState } from "react";
import MainDisplay from "./components/MainDisplay";
import Sidebar from "./components/Sidebar";
import Loading from "./components/Loading";

const API_URL = "https://api.openweathermap.org/data/2.5/weather?q=";
const API_KEY = "appid=2a44318a88c074e4bdbd09721e9f08b6";

interface WeatherResponse {
  coord: Coordinates;
  weather: WeatherCondition[];
  base: string;
  main: MainStats;
  visibility: number;
  wind: Wind;
  clouds: Clouds;
  dt: number; // Unix timestamp
  sys: SystemInfo;
  timezone: number; // Сдвиг в секундах от UTC
  id: number; // ID города
  name: string; // Название города
  cod: number; // Статус ответа (например, 200)
}

interface Coordinates {
  lon: number;
  lat: number;
}

interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

interface MainStats {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level?: number;
  grnd_level?: number;
}

interface Wind {
  speed: number;
  deg: number;
  gust?: number;
}

interface Clouds {
  all: number; // Процент облачности
}

interface SystemInfo {
  country: string;
  sunrise: number; // Unix timestamp
  sunset: number; // Unix timestamp
}

const App = () => {
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [city, setCity ] = useState("Bishkek");

  useEffect(() => {
    axios.get(`${API_URL}${city}&${API_KEY}`).then((res) => {
      setData(res.data);
      console.log(res.data);
    });
  }, []);

  if (!data) return <Loading />;

  return (
    <div className="app-container">
      <div className="overlay">
        {/* Сол жагы: Негизги маалыматтарды Props аркылуу беребиз */}
        <MainDisplay
          temp={Math.round(data.main.temp - 273.15)}
          city={data.name}
          description={data.weather[0].description}
          icon={data.weather[0].icon}
        />

        {/* Оң жагы: Деталдуу маалыматтарды беребиз */}
        <Sidebar
          setCity={setCity}
          clouds={data.clouds.all}
          humidity={data.main.humidity}
          wind={data.wind.speed}
          // Эгер API'ден жамгыр маалыматы келсе, аны да кошсоң болот
          rain={data.weather?.[0].main || ""}
        />
      </div>
    </div>
  );
};

export default App;