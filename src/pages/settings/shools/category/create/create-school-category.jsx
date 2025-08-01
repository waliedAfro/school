import "./create-school-category.css";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";

import { Link } from "react-router-dom";

export default function CreateSchoolCategories() {
  return (
    <div className="createSchoolCategory">
      <div className="headercreateSchoolCategory">
        <span className="pageTile">Create New School Category </span>

        <Link to="/settings/school-categories">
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
              <label className="formItemLable">School Category (English)</label>
              <input type="text" placeholder="High School" />
            </div>

            <div className="formItem">
              <label className="formItemLable">
                {" "}
                School Category (Arabic){" "}
              </label>
              <input type="text" placeholder="ثانوي" />
            </div>

            <div className="formItem">
              <label className="formItemLable">School Category Code </label>
              <input type="text" placeholder="HIG" />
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
              <input type="text" placeholder="High SChool  ...." />
            </div>
            <button className="formSubmitButtom">
              {" "}
              Create School Category{" "}
            </button>
          </form>
        </div>
        <div className="historyContainer"></div>
      </div>
    </div>
  );
}
