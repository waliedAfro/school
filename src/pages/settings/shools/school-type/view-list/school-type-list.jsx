import "./school-type.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { schoolTypeData } from "../../../../../service/dummies";

export default function SchoolTypeList() {
  const [rowData, setRowData] = useState(schoolTypeData);

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "typeNameEng",
      headerName: "Type Name (English)",
      flex: 0.15,
    },
    {
      field: "typeName",
      headerName: "Type Name ",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="schoolTypeStatus">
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
          <div className="schoolTypeListType">
            <Link to={"/settings/update-school-types/" + params.row.id}>
              <button className="schoolTypeListTypeEditIcon"> Edit </button>
            </Link>

            <Delete className="schoolTypeListTypeDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="schoolTypeList">
      <div className="schoolTypeListContainer">
        <div className="schoolTypeListTitle">
          <span className="title">School Type List</span>

          <Link to="/settings/create-school-types">
            <button className="createIcon">
              <Add />
              Create School Type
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
