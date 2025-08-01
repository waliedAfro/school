import "./featuredInfo.css";
import { ArrowDownward, ArrowUpward } from "@mui/icons-material";
export default function FeaturedInfo({ title, amount, rate }) {
  return (
    <div className="featuredItem">
      <span className="featuredTitle"> {title} </span>
      <div className="featuredContainer">
        <span className="featuredMoney"> {amount}</span>
        <span className="featuredMoneyRate">
          {rate}{" "}
          {rate > 0 ? (
            <ArrowUpward className="featuredIcon" />
          ) : (
            <ArrowDownward className="featuredIcon negative" />
          )}
        </span>
      </div>
      <br></br>
      <span className="featuredSub">compared to Last Month </span>
    </div>
  );
}
