import "./school-category.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { schoolCategoryData } from "../../../../../service/dummies";

export default function SchoolCategoryList() {
  const [rowData, setRowData] = useState(schoolCategoryData);

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "categoryNameEng",
      headerName: "Type Name (English)",
      flex: 0.15,
    },
    {
      field: "categoryName",
      headerName: "Type Name ",
      flex: 0.15,
    },
    {
      field: "code",
      headerName: "Category Code ",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="schoolCategoryStatus">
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
          <div className="schoolCategoryListCategory">
            <Link to={"/settings/update-school-category/" + params.row.id}>
              <button className="schoolCategoryListCategoryEditIcon">
                {" "}
                Edit{" "}
              </button>
            </Link>

            <Delete className="schoolCategoryListCategoryDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="schoolCategoryList">
      <div className="schoolCategoryListContainer">
        <div className="schoolCategoryListTitle">
          <span className="title">School Category List</span>

          <Link to="/settings/create-school-categories">
            <button className="createIcon">
              <Add />
              Create School Category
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
