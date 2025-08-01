import "./update-facility.css";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";

import { Link } from "react-router-dom";

export default function UpdateSchoolFacility() {
  return (
    <div className="updateSchoolFacility">
      <div className="headerUpdateSchoolFacility">
        <span className="pageTile">Update Facility Type </span>

        <Link to="/settings/school-facilities">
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
              <label className="formItemLable">Facility Name (English)</label>
              <input type="text" placeholder="Computer Lab" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> Facility Name (Arabic) </label>
              <input type="text" placeholder="معمل حاسوب" />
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
              <input
                type="text"
                placeholder="Computer Lab for student practies   ...."
              />
            </div>
            <button className="formSubmitButtom"> Update Facility Type </button>
          </form>
        </div>
        <div className="historyContainer"></div>
      </div>
    </div>
  );
}
