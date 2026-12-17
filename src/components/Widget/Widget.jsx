import React from "react";
import "./Widget.css";
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import {newMembers} from "../../Datas"
import Table from "react-bootstrap/Table"
import { transactions } from "../../Datas";
function Widget() {
  return (
    <div className="widget">
      <div className="leftWidget">
      <div className="userItem">
        <span className="widgetTitle">new Join Members</span>
          {newMembers.map((user)=>(
<>
        <div className="widgetUser">
          <img src={`${user.img}`} alt="" className="widgetAvatar"/>
          <div className="widgetDetails">
            <span className="widgetUsername">{user.username}</span>
            <span className="widgetJob">{user.title}</span>
          </div>
          <div className="widgetAction">
          <RemoveRedEyeIcon/>
          </div>
        </div>
</>
          ))}
      </div>
      </div>

      <div className="rightWidget">
        <span className="widgetTitle">Lasted Transactions</span>
        <div className="tableWidget">
            <Table hover>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Data</th>
          <th>Amout</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
          {transactions.map((transaction)=>(
        <tr >
              <>
          <td>
          <span className="usernameWidget">{transaction.customer}</span>
          <img className="profileWidget" src={`${transaction.img}`} alt="" />
          </td>
          <td className="text-secondary">{transaction.date}</td>
          <td>123</td>
          <td><button className={`${transaction.status}`}>{transaction.status}</button></td>
              </>

        </tr>
          ))}
     
      </tbody>
    </Table>
        </div>
      </div>
    </div>
  );
}

export default Widget;
