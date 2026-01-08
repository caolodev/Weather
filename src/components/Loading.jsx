const LoadingSugestion = ({ w, h }) => {
  return (
    <div
      className="border-2 border-[#33A5E9] border-b-transparent animate-spin rounded-full"
      style={{ width: w, height: h }}
    ></div>
  );
};

export default LoadingSugestion;
