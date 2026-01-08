import Empty from "./Empty.jsx";
import Loading from "./Loading.jsx";
import WeatherMain from "./WeatherMain.jsx";
import Daily from "./Daily.jsx";

const Container = ({ mainData, loading }) => {
  return (
    <div className="w-full flex flex-col gap-2.5 items-center">
      {loading === false && mainData?.length === 0 && <Empty />}
      {loading && <Loading w={"50px"} h={"50px"} />}

      {mainData.length > 0 && (
        <>
          <WeatherMain mainData={mainData} />
          <Daily mainData={mainData} />
        </>
      )}
    </div>
  );
};

export default Container;
