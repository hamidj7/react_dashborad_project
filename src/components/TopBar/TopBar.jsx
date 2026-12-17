import React from "react";
import NotificationsIcon from '@mui/icons-material/Notifications';
import LanguageIcon from '@mui/icons-material/Language';
import SettingsIcon from '@mui/icons-material/Settings';
import "./TopBar.css"

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbarWrapper">
        <div className="topbarLeft">
          <span className="logo">DashBoard Admin 🛠</span>
        </div>

        <div className="topbarRight">
          <div className="topbarIconContainer">
            <NotificationsIcon/>
            <span className="topIconBadge">2</span>
          </div>
          <div className="topbarIconContainer">
            <LanguageIcon />
            <span className="topIconBadge">2</span>
          </div>
          <div className="topbarIconContainer">
          <SettingsIcon/>
          </div>
          <img src="Images/profile.jpg" className="topAvatar" alt="" />
        </div>

      </div>
    </div>
  );
}

export default TopBar;
