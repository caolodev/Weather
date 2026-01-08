import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";

const ItemSugestion = ({ item, fetchWeatherData }) => {
  return (
    <button
      className="w-full text-left px-4 py-4 hover:bg-[#f8fafc] flex items-center gap-3 border-b border-[#f1f5f9] last:border-0 transition-colors"
      onClick={(e) => {
        e.preventDefault();
        fetchWeatherData(
          item.latitude,
          item.longitude,
          item.timezone,
          item.name
        );
      }}
      key={item.id}
    >
      <FontAwesomeIcon
        icon={faLocationDot}
        className="text-[#0ea5e9] text-xl"
      />
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold">{item.name}</span>
        <span className="text-sm text-[#64748b]">
          {item.admin1}, {item.country}
        </span>
      </div>
    </button>
  );
};
export default ItemSugestion;
