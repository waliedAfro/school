import "./district-list.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { districtData } from "../../../service/dummies";

export default function DistrictList() {
  const [rowData, setRowData] = useState(districtData);
  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "stateName",
      headerName: "State Name",
      flex: 0.15,
      renderCell: (params) => {
        return <span> {params.row.locality.state.stateNameEng} </span>;
      },
    },
    {
      field: "localityName",
      headerName: "LGA",
      flex: 0.15,
      renderCell: (params) => {
        return <span> {params.row.locality.localityNameEng} </span>;
      },
    },
    {
      field: "ditrictNameEng",
      headerName: "District English",
      flex: 0.15,
    },
    {
      field: "districtName",
      headerName: "District",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="districtListStatus">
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
          <div className="districtListDistrict">
            <Link to={"/district/" + params.row.id}>
              <button className="districtListDistrictEditIcon"> Edit </button>
            </Link>

            <Delete className="districtListDistrictDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="districtList">
      <div className="districtListContainer">
        <div className="districtListTitle">
          <span className="title">District List</span>

          <Link to="/createDistrict">
            <button className="createIcon">
              <Add />
              Create District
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
