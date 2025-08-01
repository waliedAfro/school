import "./locality-list.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { localityData } from "../../../service/dummies";

export default function LocalityList() {
  const [rowData, setRowData] = useState(localityData);
  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },

    {
      field: "localityNameEng",
      headerName: "LGA",
      flex: 0.15,
    },
    {
      field: "Locality",
      headerName: "Locality",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="localityListStatus">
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
      flex: 0.2,
    },
    {
      field: "action",
      headerName: "Action",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="localityListLocality">
            <Link to={"/locality/" + params.row.id}>
              <button className="localityListLocalityEditIcon"> Edit </button>
            </Link>

            <Delete className="localityListLocalityDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="localityList">
      <div className="localityListContainer">
        <div className="localityListTitle">
          <span className="title">Local Government Area (LGA) List</span>

          <Link to="/createLocality">
            <button className="createIcon">
              <Add />
              Create Locality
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
