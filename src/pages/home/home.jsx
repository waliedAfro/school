import "./home.css";
import FeaturedInfo from "../../component/featuredInfo/featuredInfo";
import Chart from "../../component/charts/chart";
import WedgetSM from "../../component/wedget/wedgetsm/wedgetsm";
import WedgetLG from "../../component/wedget/wedgetlg/wedgetlg";
export default function Home() {
  return (
    <div className="home">
      <div className="featuredContainer">
        <FeaturedInfo title="Revenu" amount="$ 15.22" rate="-11.3" />
        <FeaturedInfo title="Sale" amount="$ 15.22" rate="05.3" />
        <FeaturedInfo title="Cost" amount="$ 15.22" rate="08.3" />
        <FeaturedInfo title="Returned" amount="$ 15.22" rate="-03.3" />
      </div>

      <Chart />
      <div className="homeWedget">
        <WedgetSM />
        <WedgetLG />
      </div>
    </div>
  );
}
