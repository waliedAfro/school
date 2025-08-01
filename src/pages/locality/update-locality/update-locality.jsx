import "./update-locality.css";
import { Link } from "react-router-dom";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import statFlag from "../../../assets/img/state.jpg";
import { useState } from "react";
import { stateData } from "../../../service/dummies";

export default function UpdateLocality() {
  const [states, setStates] = useState(stateData);

  return (
    <div className="updateLocality">
      <div className="headercreateLocality">
        <span className="pageTile"> Update State </span>
        <Link to="/localties">
          <button className="backButtonIcon">
            <ArrowBack />
            <span> Back</span>
          </button>
        </Link>
      </div>
      <hr className="thinLine" />

      <div className="container">
        <div className="currentLocalityInfoContainer">
          <h5>Current Locality Information </h5>
          <hr className="thinLine" />
          <div className="localityFlg">
            <img src={statFlag} alt="" className="localityFlgImage" />
          </div>
          <hr className="thinLine" />
          <div className="currentLocalityInfo">
            <div className="localityItem">
              <div className="ItemLabel"> State Name :</div>
              <div className="itemValue"> الفونج الجديد</div>
            </div>

            <div className="localityItem">
              <div className="ItemLabel"> Locality English :</div>
              <div className="itemValue"> Sennar </div>
            </div>

            <div className="localityItem">
              <div className="ItemLabel"> Locality Code :</div>
              <div className="itemValue"> NFG</div>
            </div>

            <div className="localityItem">
              <div className="ItemLabel"> Status :</div>
              <div className="itemValue"> Active</div>
            </div>
            <hr className="thinLine" />
            <div className="localityItem">
              <div className="ItemLabel"> Description :</div>
              <div className="itemValue"> Active</div>
            </div>
          </div>
        </div>

        <div className="editableLocalityContainer">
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
                <label className="formItemLable">Locality Name (English)</label>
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
              <button className="formSubmitButtom"> Edit </button>
            </form>
          </div>
          <div className="uploadContainer"></div>
        </div>
      </div>
    </div>
  );
}
