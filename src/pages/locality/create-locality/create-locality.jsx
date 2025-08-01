import "./create-locality.css";
import { Link } from "react-router-dom";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import flag from "../../../assets/img/flag.png";
import { stateData } from "../../../service/dummies";
import { useState } from "react";

export default function CreateLocality() {
  const [states, setStates] = useState(stateData);
  return (
    <div className="createLocality">
      <div className="headercreateLocality">
        <span className="pageTile">Create New Locality </span>

        <Link to="/localties">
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
              <select name="state" id="state" className="selectItem">
                {states.map((state) => (
                  <option key={state.id} value={state.id}>
                    {state.stateNameEng}
                  </option>
                ))}
              </select>
            </div>

            <div className="formItem">
              <label className="formItemLable"> Locality Name (English) </label>
              <input type="text" placeholder="Sennar" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> Locality Name </label>
              <input type="text" placeholder="سنار" />
            </div>

            <div className="formItem">
              <label className="formItemLable"> Locality Code </label>
              <input type="text" placeholder="SENN" />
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
              <input type="text" placeholder="Note ... ." />
            </div>
            <button className="formSubmitButtom"> Create Locality </button>
          </form>
        </div>
        <div className="uploadContainer"></div>
      </div>
    </div>
  );
}
