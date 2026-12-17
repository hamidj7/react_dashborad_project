import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Link } from "react-router-dom";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useState } from "react";
import { userRows } from "../../Datas";
import "./UserList.css";

function UserList() {
  const [userDatas, setUserDatas] = useState(userRows);
  const userDelete = (userID) => {
    setUserDatas(userDatas.filter((user) => user.id !== userID));
  };

  const column = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "user",
      headerName: "User",
      width: 200,
      renderCell: (params) => {
        return (
          <Link to="/" className="link">
            <div className="userListUser">
              <img src={params.row.avatar} alt="" className="userListImg" />
              {params.row.username}
            </div>
          </Link>
        );
      },
    },
    { field: "email", headerName: "Email", width: 200 },
    { field: "status", headerName: "Status", width: 120 },
    { field: "transaction", headerName: "Transaction", width: 160 },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => {
        return (
          <>
            <Link to={`/user/${params.row.id}`} className="link">
              <button className="userListBtnEdit">Edit</button>
            </Link>
            <DeleteForeverIcon
              className="userListIconDelete"
              onClick={() => userDelete(params.row.id)}
            />
          </>
        );
      },
    },
  ];

  return (
    <div className="userList">
      <DataGrid rows={userDatas} columns={column} pageSize={2} />
    </div>
  );
}

export default UserList;
