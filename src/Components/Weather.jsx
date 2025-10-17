import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import Details from "./Details";

import Cday from "../assets/clear-day.svg";
import Cnight from "../assets/clear-night.svg";
import CCday from "../assets/cloudy-3-day.svg";
import CCnight from "../assets/cloudy-3-night.svg";
import Cloudy from "../assets/cloudy.svg";
import Broken from "../assets/Broken.png";
import Shower from "../assets/rainy-3.svg";
import Rday from "../assets/rainy-3-day.svg";
import Rnight from "../assets/rainy-3-night.svg";
import Tday from "../assets/thunderstorms-day.svg";
import Tnight from "../assets/thunderstorms-night.svg";
import Sday from "../assets/snowy-3-day.svg";
import Snight from "../assets/snowy-3-night.svg";
import Mday from "../assets/fog-day.svg";
import Mnight from "../assets/fog-night.svg";

// const Details = ({ icon, temp }) => {
//   return (
//     <div>
//       <img src={icon} alt="Image" />
//     </div>
//   );
// };

const Weather = () => {
  const api_key = "6b1f1ca000470ecdaf444e5c3dc8c8ac";
  const [text, setText] = useState("pudukkottai");
  const [icon, setIcon] = useState();
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("IN");
  const [lat, setLat] = useState(0);
  const [log, setLog] = useState(0);
  const [hum, setHum] = useState(0);
  const [wind, setWind] = useState(0);
  const [climate, setClimate] = useState()

  const [cityNot, setCityNot] = useState(false);
  const [load, setLoad] = useState(false);
 const [error, setError] = useState(null);

  const Search = async () => {
    setLoad(true);
    let Url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;

    try {
      let response = await fetch(Url);
      let data = await response.json();

      if (data.cod === "404") {
        console.log("City Not Found");
        setCityNot(true);
        setLoad(false);
        return;
      }
      setTemp(data.main.temp);
      setHum(data.main.humidity);
      setCity(data.name);
      setCountry(data.sys.country);
      setWind(data.wind.speed);
      setLat(data.coord.lat);
      setLog(data.coord.lon);
      const WI = data.weather[0].icon;
      setIcon(wIconImg[WI] || Cday);
      setClimate(data.weather[0].description);
      setCityNot(false);
      setError(null);
    } catch(error) {
      console.error("An error occurred:", error.message);
      setError("An error occurred when fetching the weather data.");
    } finally {
      setLoad(false);
      
    }
  };

  const wIconImg = {
    "01d": Cday,
    "01n": Cnight,
    "02d": CCday,
    "02n": CCnight,
    "03d": Cloudy,
    "03n": Cloudy,
    "04d": Broken,
    "04n": Broken,
    "09d": Shower,
    "09n": Shower,
    "10d": Rday,
    "10n": Rnight,
    "11d": Tday,
    "11n": Tnight,
    "13d": Sday,
    "13n": Snight,
    "50d": Mday,
    "50n": Mnight,
  };

  useEffect(function () {
    Search();
  }, [] );

  const HandleCity = (e) => {
    setText(e.target.value);
  };

  const HandleKey = (e) => {
    if (e.key === "Enter") {
      Search();
    }
  };

  return (
    <div className=" bg-white rounded-md">
      <div className="w-80  place-items-center p-2">
        <div className="w-60 flex items-center  border border-sky-600 rounded-2xl p-1 mt-2">
          <input
            type="search"
            className="flex-1 border-none outline-none ml-1"
            placeholder="Search City"
            value={text}
            onChange={HandleCity}
            onKeyDown={HandleKey}
          />
          <FaSearch className="m-1 cursor-pointer" onClick={() => Search()} />
        </div>
        {!load && !cityNot && <Details
          Icon={icon}
          temp={temp}
          city={city}
          country={country}
          lat={lat}
          log={log}
          hum={hum}
          wind={wind}
          Climate={climate}
        /> }
        {load && (
          <div className="text-[25px] font-[400] mt-[10px] text-zinc-500">
            Loading...
          </div>
        )}
        {error && <div className="text-[15px] font-[400] mt-[10px] text-center text-zinc-500">{error}</div>}
        {cityNot && (
          <div className="text-[25px] font-[400] mt-[10px] text-zinc-500">
            City not found
          </div>
        )}
        <p className="text-[15px] p-1 text-zinc-500">
          Designed by <span className="text-zinc-800">Jai</span>
        </p>
      </div>
    </div>
  );
};

export default Weather;
