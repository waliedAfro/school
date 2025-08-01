import "./create-state.css";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import flag from "../../../assets/img/flag.png";
import { Link } from "react-router-dom";

export default function CreateState() {
  return (
    <div className="createState">
      <div className="headercreateState">
        <span className="pageTile">Create New State </span>

        <Link to="/states">
          <button className="backButtonIcon">
            <ArrowBack />
            <span> Back</span>
          </button>
        </Link>
      </div>
      <hr className="thinLine" />
      <div className="container">
        <div className="formContainer">
          <form>
            <div className="formItem">
              <label className="formItemLable"> State Name</label>
              <input type="text" placeholder="دارفور" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> State Name (English) </label>
              <input type="text" placeholder="Darfour" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> State Code </label>
              <input type="text" placeholder="DAR" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> Status</label>
              <select name="status" id="status" className="selectItem">
                <option value="active"> Active</option>
                <option value="disabled"> disabled</option>
              </select>
            </div>

            <div className="formItem">
              <label className="formItemLable"> Description </label>
              <input type="text" placeholder="Darfour" />
            </div>
            <button className="formSubmitButtom"> Create State </button>
          </form>
        </div>
        <div className="uploadContainer">
          <img src={flag} alt="" className="flagIcon" />
          <label htmlFor="file">
            <Publish />
          </label>
          <input
            type="file"
            name="file"
            id="file"
            style={{ display: "none" }}
          />
        </div>
      </div>
    </div>
  );
}
