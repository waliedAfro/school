import "./level.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { levelData } from "../../../../../service/dummies";

export default function LevelList() {
  const [rowData, setRowData] = useState(levelData);

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "category",
      headerName: "Category",
      flex: 0.15,
      renderCell: (params) => {
        return <span> {params.row.category.categoryNameEng} </span>;
      },
    },
    {
      field: "levelNameEng",
      headerName: "Level Name (English)",
      flex: 0.15,
    },
    {
      field: "levelName",
      headerName: "Level Name (Arabic) ",
      flex: 0.15,
    },

    {
      field: "levelOrder",
      headerName: "Level Order",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="levelStatus">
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
          <div className="levelType">
            <Link to={"/settings/update-level/" + params.row.id}>
              <button className="levelEditIcon"> Edit </button>
            </Link>

            <Delete className="levelDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="level">
      <div className="levelContainer">
        <div className="levelTitle">
          <span className="title"> Levels List</span>

          <Link to="/settings/create-level">
            <button className="createIcon">
              <Add />
              Create Level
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
