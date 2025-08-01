import React from "react";
import "./topbar.css";
import sara from "../../assets/img/sara.jpg";
import { NotificationsNone, Language, Settings } from "@mui/icons-material";
function Topbar() {
  return (
    <div className="topbar">
      <div className="topbarWraper">
        <div className="topbarLeft">
          <span className="logo">Talimoon</span>
        </div>
        <div className="topbarRight">
          <div className="topbarIconsContainer">
            <NotificationsNone />
            <span className="topIconsBadage">2</span>
          </div>
          <div className="topbarIconsContainer">
            <Language />
          </div>
          <div className="topbarIconsContainer">
            <Settings />
          </div>

          <div className="topbarIconsContainer">
            <img src={sara} alt="" className="topAvatar" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
