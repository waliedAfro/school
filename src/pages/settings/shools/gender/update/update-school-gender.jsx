import "./update-school-gender.css";
import React from "react";
import { Link } from "react-router-dom";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import { useState } from "react";
import { schoolGenderData } from "../../../../../service/dummies";

export default function UpdateSchoolGender() {
  const [schoolGender, setSchoolGender] = useState(schoolGenderData);

  return (
    <div className="updateSchoolGender">
      <div className="headercreateSchoolGender">
        <span className="pageTile"> Update School Gender </span>
        <Link to="/settings/school-genders">
          <button className="backButtonIcon">
            <ArrowBack />
            <span> Back</span>
          </button>
        </Link>
      </div>
      <hr className="thinLine" />

      <div className="container">
        <div className="editableSchoolGenderContainer">
          <div className="formContainer">
            <form>
              <div className="formItem">
                <label className="formItemLable">
                  School Gender (English){" "}
                </label>
                <input type="text" placeholder="Boys" />
              </div>

              <div className="formItem">
                <label className="formItemLable">School Gender (Arabic) </label>
                <input type="text" placeholder="بنين" />
              </div>

              <div className="formItem">
                <label className="formItemLable">School Gender Code </label>
                <input type="text" placeholder="BOY" />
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
                <input type="text" placeholder="Boys School   ...." />
              </div>
              <button className="formSubmitButtom">
                {" "}
                Update School Gender{" "}
              </button>
            </form>
          </div>
          <div className="historyContainer"></div>
        </div>
      </div>
    </div>
  );
}
