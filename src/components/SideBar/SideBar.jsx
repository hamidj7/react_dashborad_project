import React from "react";
import LineStyleIcon from "@mui/icons-material/LineStyle";
import TimelineIcon from "@mui/icons-material/Timeline";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import BarChartIcon from "@mui/icons-material/BarChart";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import DynamicFeedIcon from "@mui/icons-material/DynamicFeed";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ReportIcon from "@mui/icons-material/WorkOutline";
import { Link } from "react-router-dom";
import "./SideBar.css"

function SideBar() {
  return (
    <div>
      <div className="sidebar">
        <div className="sidebarWrapper">
          <div className="sidebarMenu">
            <h3 className="sidebarTitle">Dashboard</h3>
            <ul className="sideBarList">
              <Link to="" className="link">
                <li className="sidebarListItem">
                  <LineStyleIcon className="sidebarIcon" />
                  Home
                </li>
              </Link>

              <li className="sidebarListItem ">
                <TimelineIcon className="sidebarIcon" />
                #Analytics#
              </li>
              <li className="sidebarListItem ">
                <TrendingUpIcon className="sidebarIcon" />
                #sales#
              </li>
            </ul>
          </div>
        </div>
        <div className="sidebarWrapper">
          <div className="sidebarMenu">
            <h3 className="sidebarTitle">Quick menu</h3>
            <ul className="sideBarList">
              <Link to="users" className="link">
                <li className="sidebarListItem ">
                  <PermIdentityIcon className="sidebarIcon" />
                  Users
                </li>
              </Link>

              <Link to="newUser" className="link">
                <li className="sidebarListItem ">
                  <PermIdentityIcon className="sidebarIcon" />
                 # New Users#
                </li>
              </Link>

              <Link to="/products" className="link">
                <li className="sidebarListItem ">
                  <StorefrontIcon className="sidebarIcon" />
                  Product
                </li>
              </Link>

              <li className="sidebarListItem ">
                <AttachMoneyIcon className="sidebarIcon" />
                #Transactions#
              </li>
              <li className="sidebarListItem ">
                <BarChartIcon className="sidebarIcon" />
                #Reports#
              </li>
            </ul>
          </div>
        </div>
        <div className="sidebarWrapper">
          <div className="sidebarMenu">
            <h3 className="sidebarTitle">#Notifications#</h3>
            <ul className="sideBarList">
              <li className="sidebarListItem ">
                <MailOutlineIcon className="sidebarIcon" />
                #Mail#
              </li>
              <li className="sidebarListItem ">
                <DynamicFeedIcon className="sidebarIcon" />
                #Feedback#
              </li>
              <li className="sidebarListItem ">
                <ChatBubbleOutlineIcon className="sidebarIcon" />
                #Messages#
              </li>
            </ul>
          </div>
        </div>
        <div className="sidebarWrapper">
          <div className="sidebarMenu">
            <h3 className="sidebarTitle">Staff</h3>
            <ul className="sideBarList">
              <li className="sidebarListItem ">
                <LineStyleIcon className="sidebarIcon" />
                Manage
              </li>
              <li className="sidebarListItem ">
                <TimelineIcon className="sidebarIcon" />
                Analytics
              </li>
              <li className="sidebarListItem ">
                <ReportIcon className="sidebarIcon" />
                Reports
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SideBar;
