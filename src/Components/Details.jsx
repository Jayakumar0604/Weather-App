import Humidity from "../assets/haze.svg";
import Wind from "../assets/wind.svg";

const Details = ({ Icon, temp, city, country, lat, log, hum, wind, Climate }) => {
  return (
    <>
      <div className="mb-1 ">
        <img src={Icon} alt="Image"  className="w-[160px] mt-1 "/>
      </div>
      <div className="text-[12px]  text-zinc-500 pb-1 uppercase">{Climate}</div>
      <div className="mt-[5p] text-[32px] text-zinc-800 uppercase font-roboto">
        {temp}°C
      </div>
      <div className="mt-[5px] text-[35px] text-yellow-500 uppercase">
        {city}
      </div>
      <div className="mt-[5px] text-[32px] text-zinc-500 uppercase">
        {country}
      </div>
      <div className="flex gap-5">
        <div className="flex flex-col justify-center items-center p-1">
          Lattitude{" "}
          <span className="text-[18px] font-bold text-stone-500 pt-1">
            {lat}
          </span>
        </div>
        <div className="flex flex-col justify-center items-center p-1">
          Longitude{" "}
          <span className="text-[18px] font-bold text-stone-500 pt-1">
            {log}
          </span>
        </div>
      </div>
      <div className="flex justify-between gap-30 text-center">
        <div className="px-1">
          <img src={Humidity} alt="Humidity" className="w-[50px] pt-1 " />
          <div>
            <h1 className="text-[18px] font-bold text-stone-500 pt-1">
              {hum}%
            </h1>
            <h1 className="text-[12px]  text-zinc-500 pt-1">Humidity</h1>
          </div>
        </div>
        <div>
          <img src={Wind} alt="Wind" className="w-[50px] pt-1 ml-5" />
          <div>
            <h1 className="text-[18px] font-bold text-stone-500 pt-1">
              {wind} km/h
            </h1>
            <h1 className="text-[12px]  text-zinc-500 pt-1">Wind Speed</h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Details;
