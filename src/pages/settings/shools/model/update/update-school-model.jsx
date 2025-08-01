import "./update-school-model.css";
import React from "react";
import { Link } from "react-router-dom";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import { useState } from "react";
import { schoolModelData } from "../../../../../service/dummies";

export default function UpdateSchoolModel() {
  const [schoolModel, setSchoolModel] = useState(schoolModelData);

  return (
    <div className="updateSchoolModel">
      <div className="headercreateSchoolModel">
        <span className="pageTile"> Update School Model </span>
        <Link to="/settings/school-Models">
          <button className="backButtonIcon">
            <ArrowBack />
            <span> Back</span>
          </button>
        </Link>
      </div>
      <hr className="thinLine" />

      <div className="container">
        <div className="editableSchoolModelContainer">
          <div className="formContainer">
            <form>
              <div className="formItem">
                <label className="formItemLable">School Model (English) </label>
                <input type="text" placeholder="Ordinary School" />
              </div>

              <div className="formItem">
                <label className="formItemLable">School Model (Arabic) </label>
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
                <input type="text" placeholder="Ordinary  School   ...." />
              </div>
              <button className="formSubmitButtom">
                {" "}
                Update School Model{" "}
              </button>
            </form>
          </div>
          <div className="historyContainer"></div>
        </div>
      </div>
    </div>
  );
}
