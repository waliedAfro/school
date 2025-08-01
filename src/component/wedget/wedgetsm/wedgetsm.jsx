import "./wedgetsm.css";
import sara from "../../../assets/img/sara.jpg";
import { Visibility } from "@mui/icons-material";
export default function WedgetSM() {
  return (
    <div className="wedgetsm">
      <h3 className="wedgetsmTitle"> New Join Member </h3>
      <ul className="wedgetsmList">
        <li className="wedgetsmListItem">
          <img src={sara} alt="" className="wedgetsmListItemImg" />

          <div className="wedgetsmListItemInfo">
            <div className="wedgetsmListItemName">
              <span>Sara Elwalied</span>
            </div>
            <div className="wedgetsmListitemPosition">
              <span>software Engineer</span>
            </div>
          </div>

          <button className="wedgetsmlistItembutton">
            <Visibility className="visibilityIcon" />
            Visibility
          </button>
        </li>
      </ul>

      <ul className="wedgetsmList">
        <li className="wedgetsmListItem">
          <img src={sara} alt="" className="wedgetsmListItemImg" />

          <div className="wedgetsmListItemInfo">
            <div className="wedgetsmListItemName">
              <span> Murad Elwalied</span>
            </div>
            <div className="wedgetsmListitemPosition">
              <span>AI Engineer</span>
            </div>
          </div>

          <button className="wedgetsmlistItembutton">
            <Visibility className="visibilityIcon" />
            Visibility
          </button>
        </li>
      </ul>

      <ul className="wedgetsmList">
        <li className="wedgetsmListItem">
          <img src={sara} alt="" className="wedgetsmListItemImg" />

          <div className="wedgetsmListItemInfo">
            <div className="wedgetsmListItemName">
              <span>Maram Elwalied</span>
            </div>
            <div className="wedgetsmListitemPosition">
              <span>Project Manager</span>
            </div>
          </div>

          <button className="wedgetsmlistItembutton">
            <Visibility className="visibilityIcon" />
            Visibility
          </button>
        </li>
      </ul>

      <ul className="wedgetsmList">
        <li className="wedgetsmListItem">
          <img src={sara} alt="" className="wedgetsmListItemImg" />

          <div className="wedgetsmListItemInfo">
            <div className="wedgetsmListItemName">
              <span>Faris Elwalied</span>
            </div>
            <div className="wedgetsmListitemPosition">
              <span>API Archecture</span>
            </div>
          </div>

          <button className="wedgetsmlistItembutton">
            <Visibility className="visibilityIcon" />
            Visibility
          </button>
        </li>
      </ul>

      <ul className="wedgetsmList">
        <li className="wedgetsmListItem">
          <img src={sara} alt="" className="wedgetsmListItemImg" />

          <div className="wedgetsmListItemInfo">
            <div className="wedgetsmListItemName">
              <span>Omer Mohamed</span>
            </div>
            <div className="wedgetsmListitemPosition">
              <span>software Developer</span>
            </div>
          </div>

          <button className="wedgetsmlistItembutton">
            <Visibility className="visibilityIcon" />
            Visibility
          </button>
        </li>
      </ul>
    </div>
  );
}
