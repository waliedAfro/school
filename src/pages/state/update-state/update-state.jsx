import { Link } from "react-router-dom";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import "./update-state.css";
import statFlag from "../../../assets/img/state.jpg";

export default function UpdateState() {
  return (
    <div className="updateLocality">
      <div className="headercreateLocality">
        <span className="pageTile"> Update State </span>
        <Link to="/states">
          <button className="backButtonIcon">
            <ArrowBack />
            <span> Back</span>
          </button>
        </Link>
      </div>
      <hr className="thinLine" />

      <div className="container">
        <div className="currentStateInfoContainer">
          <h5>Current State Information </h5>
          <hr className="thinLine" />
          <div className="stateFlg">
            <img src={statFlag} alt="" className="stateFlgImage" />
          </div>
          <hr className="thinLine" />
          <div className="currentstateInfo">
            <div className="stateItem">
              <div className="ItemLabel"> State Name :</div>
              <div className="itemValue"> الفونج الجديد</div>
            </div>

            <div className="stateItem">
              <div className="ItemLabel"> State Name English :</div>
              <div className="itemValue"> New Foung </div>
            </div>

            <div className="stateItem">
              <div className="ItemLabel"> State Code :</div>
              <div className="itemValue"> NFG</div>
            </div>

            <div className="stateItem">
              <div className="ItemLabel"> Status :</div>
              <div className="itemValue"> Active</div>
            </div>
            <hr className="thinLine" />
            <div className="stateItem">
              <div className="ItemLabel"> Description :</div>
              <div className="itemValue"> Active</div>
            </div>
          </div>
        </div>

        <div className="editableStateContainer">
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
              <button className="formSubmitButtom"> Update State </button>
            </form>
          </div>
          <div className="uploadContainer">
            <img src={statFlag} alt="" className="flagIcon" />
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
    </div>
  );
}
