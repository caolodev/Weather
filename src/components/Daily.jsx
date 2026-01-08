const Daily = ({ mainData }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 justify-center w-full">
      {mainData[1].map((item, index) => {
        return (
          <div
            key={index}
            className="bg-white px-8 py-4 rounded-3xl border border-[#f1f5f9] flex flex-col items-center text-center gap-2 shadow-sm"
          >
            <span className="text-xs font-bold text-[#94a3b8] uppercase">
              {item.date}
            </span>
            <span className="text-3xl">{item.emoji}</span>
            <span className="font-bold text-lg">{item.max}°C</span>
            <span className="text-xs text-[#94a3b8]">{item.min}°C</span>
          </div>
        );
      })}
    </div>
  );
};
export default Daily;
