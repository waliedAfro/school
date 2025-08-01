import "./update-district.css";
import React from "react";
import { Link } from "react-router-dom";
import { EmojiFlags, Publish, ArrowBack } from "@mui/icons-material";
import statFlag from "../../../assets/img/state.jpg";
import { useState } from "react";
import { stateData, localityData } from "../../../service/dummies";

export default function UpdateDistrict() {
  const [states, setStates] = useState(stateData);
  const [localities, setLocalities] = useState();

  const handleStateChange = (e) => {
    const stateId = e.target.value;
    setLocalities(
      localityData.filter((locality) => locality.state.id === Number(stateId))
    );
  };

  return (
    <div className="updateDistrict">
      <div className="headercreateDistrict">
        <span className="pageTile"> Update District </span>
        <Link to="/districts">
          <button className="backButtonIcon">
            <ArrowBack />
            <span> Back</span>
          </button>
        </Link>
      </div>
      <hr className="thinLine" />

      <div className="container">
        <div className="currentDistrictInfoContainer">
          <h5>Current District Information </h5>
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

        <div className="editableDistrictContainer">
          <div className="formContainer">
            <form>
              <div className="formItem">
                <label className="formItemLable"> State Name</label>
                <select
                  name="state"
                  id="state"
                  className="selectItem"
                  onChange={handleStateChange}
                >
                  {states.map((state) => (
                    <option key={state.id} value={state.id}>
                      {state.stateNameEng}
                    </option>
                  ))}
                </select>
              </div>

              <div className="formItem">
                <label className="formItemLable"> Locality Name</label>
                <select name="locality" id="locality" className="selectItem">
                  <option> --- select ---</option>
                  {localities?.map((locality) => (
                    <option key={locality.id} value={locality.id}>
                      {locality.localityNameEng}
                    </option>
                  ))}
                </select>
              </div>

              <div className="formItem">
                <label className="formItemLable">
                  {" "}
                  District Name (English){" "}
                </label>
                <input type="text" placeholder="Gireiwa" />
              </div>

              <div className="formItem">
                <label className="formItemLable"> District Name </label>
                <input type="text" placeholder="جيريوة" />
              </div>

              <div className="formItem">
                <label className="formItemLable"> District Code </label>
                <input type="text" placeholder="GRWA" />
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
              <button className="formSubmitButtom"> Create District </button>
            </form>
          </div>
          <div className="uploadContainer"></div>
        </div>
      </div>
    </div>
  );
}
