import "./create-level.css";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";

import { Link } from "react-router-dom";
import { schoolCategoryData } from "../../../../../service/dummies";

export default function CreateLevel() {
  return (
    <div className="createLevel">
      <div className="headercreateLevel">
        <span className="pageTile">Create New Level </span>

        <Link to="/settings/levels">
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
              <label className="formItemLable"> Category </label>
              <select name="category" id="category" className="selectItem">
                {schoolCategoryData.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.categoryNameEng}
                  </option>
                ))}
              </select>
            </div>

            <div className="formItem">
              <label className="formItemLable">Level Name (English)</label>
              <input type="text" placeholder="Grade 1" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> Level Name (Arabic) </label>
              <input type="text" placeholder="الصف الأول " />
            </div>

            <div className="formItem">
              <label className="formItemLable"> Level Order </label>
              <select name="levelOrder" id="levelOrder" className="selectItem">
                <option value="1"> 1</option>
                <option value="2"> 2</option>
                <option value="3"> 3</option>
                <option value="4"> 4</option>
                <option value="5"> 5</option>
                <option value="6"> 6</option>
                <option value="7"> 7</option>
                <option value="8"> 8</option>
                <option value="9"> 9</option>
                <option value="10"> 10</option>
                <option value="11"> 11</option>
                <option value="12"> 12</option>
              </select>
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
              <input type="text" placeholder="Grade student settings   ...." />
            </div>
            <button className="formSubmitButtom"> Create Level </button>
          </form>
        </div>
        <div className="historyContainer"></div>
      </div>
    </div>
  );
}
