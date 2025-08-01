import "./create-school-model.css";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";

import { Link } from "react-router-dom";

export default function CreateSchoolModel() {
  return (
    <div className="createSchoolModel">
      <div className="headercreateSchoolModel">
        <span className="pageTile">Create New School Model </span>

        <Link to="/settings/school-models">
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
              <label className="formItemLable">School Model (English)</label>
              <input type="text" placeholder="Ordinary school" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> School Model (Arabic) </label>
              <input type="text" placeholder="مدرسة عادية" />
            </div>

            <div className="formItem">
              <label className="formItemLable">School Model Code </label>
              <input type="text" placeholder="ORD" />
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
              <input type="text" placeholder="Ordnary  SChool  ...." />
            </div>
            <button className="formSubmitButtom"> Create School Model </button>
          </form>
        </div>
        <div className="historyContainer"></div>
      </div>
    </div>
  );
}
