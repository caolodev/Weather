import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faDroplet,
  faWind,
} from "@fortawesome/free-solid-svg-icons";
const WeatherMain = ({ mainData }) => {
  return (
    <div className="w-full pb-8">
      {mainData[0].map((item, index) => {
        return (
          <div
            key={index}
            className="bg-white p-8 rounded-4xl shadow-lg border border-[#f1f5f9] flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="space-y-4 text-center md:text-left">
              <div className="text-[16px] inline-flex items-center gap-2 px-3 py-1 bg-[#f0f9ff] text-[#0369a1] rounded-full text-sm font-bold uppercase tracking-wider">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="lucide lucide-map-pin w-4 h-4"
                />
                {item.name}
              </div>
              <div>
                <p className="text-7xl font-extrabold text-[#0f172a]">
                  {item.temp}
                  °C
                </p>
                <p className="text-xl text-[#64748b] font-medium">
                  {item.description}
                </p>
              </div>
              <div className="flex gap-6 justify-center md:justify-start pt-2">
                <p className="flex items-center gap-2 text-[#64748b]">
                  <FontAwesomeIcon
                    icon={faDroplet}
                    className="lucide lucide-droplets w-5 h-5 text-[#3b82f6]"
                  />
                  {item.wind}
                </p>
                <p className="flex items-center gap-2 text-[#64748b]">
                  <FontAwesomeIcon
                    icon={faWind}
                    className="lucide lucide-wind w-5 h-5 text-[#0ea5e9]"
                  />
                  {item.humidity}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[#64748b]">
              <span className="text-9xl drop-shadow-xl select-none">
                {item.emoji}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default WeatherMain;
