import "./school-gender.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { schoolGenderData } from "../../../../../service/dummies";

export default function SchoolGenderList() {
  const [rowData, setRowData] = useState(schoolGenderData);

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "genderNameEng",
      headerName: "Gender Name (English)",
      flex: 0.15,
    },
    {
      field: "genderName",
      headerName: "Gender Name (Arabic) ",
      flex: 0.15,
    },
    {
      field: "code",
      headerName: "Gender Code ",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="schoolGenderStatus">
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
          <div className="schoolGenderListGender">
            <Link to={"/settings/update-school-gender/" + params.row.id}>
              <button className="schoolGenderListGenderEditIcon"> Edit </button>
            </Link>

            <Delete className="schoolGenderListGenderDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="schoolGenderList">
      <div className="schoolGenderListContainer">
        <div className="schoolGenderListTitle">
          <span className="title">School Gender List</span>

          <Link to="/settings/create-school-genders">
            <button className="createIcon">
              <Add />
              Create School Gender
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
