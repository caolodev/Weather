import ItemSugestion from "./ItemSugestion.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Loading from "./Loading.jsx";
const Form = ({
  query,
  setQuery,
  loadingSugestion,
  sugestions,
  fetchWeatherData,
}) => {
  return (
    <div className=" w-full max-w-xl relative">
      <div className="w-full relative">
        <div className="absolute h-full left-3 flex items-center justify-center">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="lucide lucide-search w-5 h-5 text-[#94a3b8]"
          />
        </div>
        <input
          className="w-full h-14 pl-10 pr-10 bg-white border-2 border-[#e2e8f0] rounded-2xl text-lg focus:outline-none focus:border-[#0ea5e9] transition-all shadow-sm"
          type="text"
          placeholder="pesquisar uma cidade ..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {loadingSugestion && (
          <div className="absolute h-full right-3 flex items-center justify-center top-0">
            <Loading w={"18px"} h={"18px"} />
          </div>
        )}
      </div>

      {sugestions?.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#e2e8f0] rounded-2xl shadow-xl z-50 overflow-hidden">
          {sugestions.map((item, index) => {
            return (
              <ItemSugestion
                item={item}
                fetchWeatherData={fetchWeatherData}
                key={index}
              />
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Form;
