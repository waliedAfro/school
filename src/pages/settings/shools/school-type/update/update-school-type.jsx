import "./update-school-type.css";
import React from "react";
import { Link } from "react-router-dom";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import { useState } from "react";
import { schoolTypeData } from "../../../../../service/dummies";

export default function UpdateSchoolType() {
  const [schoolType, setSchoolType] = useState(schoolTypeData);

  return (
    <div className="updateSchoolType">
      <div className="headercreateSchoolType">
        <span className="pageTile"> Update School Type </span>
        <Link to="/settings/school-types">
          <button className="backButtonIcon">
            <ArrowBack />
            <span> Back</span>
          </button>
        </Link>
      </div>
      <hr className="thinLine" />

      <div className="container">
        <div className="editableSchoolTypeContainer">
          <div className="formContainer">
            <form>
              <div className="formItem">
                <label className="formItemLable"> School Type (English) </label>
                <input type="text" placeholder="Government" />
              </div>

              <div className="formItem">
                <label className="formItemLable"> School Type (Arabic) </label>
                <input type="text" placeholder="حكومي" />
              </div>

              <div className="formItem">
                <label className="formItemLable">School Type Code </label>
                <input type="text" placeholder="GOV" />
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
                  placeholder="established and running by government ...."
                />
              </div>
              <button className="formSubmitButtom"> Update School Type </button>
            </form>
          </div>
          <div className="historyContainer"></div>
        </div>
      </div>
    </div>
  );
}
