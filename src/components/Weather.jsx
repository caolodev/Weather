import { useEffect, useState } from "react";

import Header from "./Header.jsx";
import Form from "./Form.jsx";
import Container from "./Container.jsx";
const Weather = () => {
  const [query, setQuery] = useState("");
  const [sugestions, setSugestions] = useState([]);
  const [loadingSugestion, setLoadingSugestion] = useState(false);
  const [mainData, setMainData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoadingSugestion(true);
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=5`;
        const res = await fetch(url);
        if (!res.ok) return console.log("Erro ao buscar dados meteorológicos");
        const { results } = await res.json();
        setSugestions(results);
      } catch (err) {
        console.error("cidade não encontrada:" + err);
      } finally {
        setLoadingSugestion(false);
      }
    }
    fetchData();
  }, [query]);

  const weatherMap = {
    0: { text: "Céu limpo", emoji: "☀️" },
    1: { text: "Parcialmente nublado", emoji: "🌤️" },
    2: { text: "Nublado", emoji: "☁️" },
    3: { text: "Céu limpo com algumas nuvens", emoji: "🌤️" },
    45: { text: "Neblina", emoji: "🌫️" },
    48: { text: "Nevoeiro gelado", emoji: "🌫️❄️" },
    51: { text: "Chuvisco leve", emoji: "🌦️" },
    53: { text: "Chuvisco moderado", emoji: "🌦️" },
    55: { text: "Chuvisco intenso", emoji: "🌧️" },
    56: { text: "Chuvisco gelado leve", emoji: "🌧️❄️" },
    57: { text: "Chuvisco gelado intenso", emoji: "🌧️❄️" },
    61: { text: "Chuva leve", emoji: "🌧️" },
    63: { text: "Chuva moderada", emoji: "🌧️" },
    65: { text: "Chuva forte", emoji: "🌧️🌧️" },
    66: { text: "Chuva gelada leve", emoji: "🌧️❄️" },
    67: { text: "Chuva gelada forte", emoji: "🌧️❄️" },
    71: { text: "Neve leve", emoji: "❄️" },
    73: { text: "Neve moderada", emoji: "❄️" },
    75: { text: "Neve forte", emoji: "❄️❄️" },
    77: { text: "Granizo", emoji: "🌨️" },
    80: { text: "Chuva intermitente leve", emoji: "🌦️" },
    81: { text: "Chuva intermitente moderada", emoji: "🌧️" },
    82: { text: "Chuva intermitente forte", emoji: "🌧️🌧️" },
    85: { text: "Neve intermitente leve", emoji: "🌨️" },
    86: { text: "Neve intermitente forte", emoji: "❄️🌨️" },
    95: { text: "Tempestade", emoji: "⛈️" },
    96: { text: "Tempestade com granizo leve", emoji: "⛈️❄️" },
    99: { text: "Tempestade com granizo forte", emoji: "⛈️❄️" },
  };

  const weekDay = (day) => {
    const date = new Date(day);
    const options = { weekday: "short" };
    const dayOfWeek = new Intl.DateTimeFormat("pt-PT", options).format(date);
    return dayOfWeek;
  };

  async function fetchWeatherData(lat, lon, timezone, name) {
    try {
      setSugestions([]);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=${timezone}`;
      setMainData([]);
      setLoading(true);
      setQuery("");
      const res = await fetch(url);
      if (!res.ok) return console.log("algo correu mau...");
      const { current, daily } = await res.json();

      const date = daily.time.slice(1, 6);
      const temp_min = daily.temperature_2m_min.slice(1, 6);
      const temp_max = daily.temperature_2m_max.slice(1, 6);
      const code = daily.weather_code.slice(1, 6);
      const dailyArray = date.map((item, index) => {
        return {
          name: name,
          date: weekDay(item),
          max: Math.round(temp_max[index]),
          min: Math.round(temp_min[index]),
          emoji: weatherMap[[code[index]]].emoji,
          description: weatherMap[[code[index]]].text,
        };
      });

      setMainData([
        [
          {
            name: name,
            temp: Math.round(current.temperature_2m),
            humidity: current.relative_humidity_2m,
            emoji: weatherMap[current.weather_code].emoji,
            description: weatherMap[current.weather_code].text,
            wind: current.wind_speed_10m,
          },
        ],
        dailyArray,
      ]);
    } catch (err) {
      console.log("dados não encontrados: " + err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center gap-7">
      <Header />
      <Form
        query={query}
        setQuery={setQuery}
        loadingSugestion={loadingSugestion}
        sugestions={sugestions}
        fetchWeatherData={fetchWeatherData}
      />
      <Container mainData={mainData} loading={loading} />
    </div>
  );
};
export default Weather;
