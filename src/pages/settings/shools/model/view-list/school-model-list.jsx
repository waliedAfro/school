import "./school-model.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { schoolModelData } from "../../../../../service/dummies";

export default function SchoolModelList() {
  const [rowData, setRowData] = useState(schoolModelData);

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "modelNameEng",
      headerName: "Model Name (English)",
      flex: 0.15,
    },
    {
      field: "modelName",
      headerName: "Model Name (Arabic) ",
      flex: 0.15,
    },
    {
      field: "code",
      headerName: "Model Code ",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="schoolModelStatus">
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
      field: "action",
      headerName: "Action",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="schoolModelListGender">
            <Link to={"/settings/update-school-model/" + params.row.id}>
              <button className="schoolModelListModelEditIcon"> Edit </button>
            </Link>

            <Delete className="schoolModelListModelDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="schoolModelList">
      <div className="schoolModelListContainer">
        <div className="schoolModelListTitle">
          <span className="title">School Model List</span>

          <Link to="/settings/create-school-model">
            <button className="createIcon">
              <Add />
              Create School Model
            </button>
          </Link>
        </div>
        <hr className="hrHeader" />

        <DataGrid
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
          checkboxSelection
          disableRowSelectionOnClick
        />
      </div>
    </div>
  );
}
