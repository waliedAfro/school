import "./state-list.css";

import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { stateData } from "../../../service/dummies";
import { useState } from "react";
export default function StateList() {
  const [rowData, setRowData] = useState(stateData);
  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "stateName",
      headerName: "State name",
      width: 250,
      editable: true,
    },
    {
      field: "stateNameEng",
      headerName: "State Name (Eng)",
      width: 250,
      editable: true,
    },
    {
      field: "status",
      headerName: "Status",
      width: 110,
      renderCell: (params) => {
        return (
          <div className="stateListStatus">
            {params.row.status === "Active" ? (
              <ToggleOn
                style={{
                  color: "green",
                  marginRight: "10px",
                }}
              />
            ) : (
              <ToggleOff style={{ color: "red", marginRight: "10px" }} />
            )}
            <span> {params.row.status} </span>
          </div>
        );
      },
    },
    {
      field: "description",
      headerName: "Description",
      sortable: false,
      width: 250,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => {
        return (
          <div className="stateListState">
            <Link to={"/state/" + params.row.id}>
              <button className="stateListStateEditIcon"> Edit </button>
            </Link>

            <Delete className="stateListStateDeleteIcon" />
          </div>
        );
      },
      width: 160,
    },
  ];

  return (
    <div className="stateList">
      <div className="stateListContainer">
        <div className="stateListTitle">
          <span className="title">States List</span>

          <Link to="/createState">
            <button className="createIcon">
              <Add />
              Create State
            </button>
          </Link>
        </div>
        <hr className="hrHeader" />

        <DataGrid
          disableRowSelectionOnClick
          rows={rowData}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
              },
            },
          }}
          pageSizeOptions={[10]}
        />
      </div>
    </div>
  );
}
