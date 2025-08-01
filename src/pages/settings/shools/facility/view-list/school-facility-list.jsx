import "./school-facility.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
import { useState } from "react";
import { schoolFacilityData } from "../../../../../service/dummies";

export default function SchoolFacilityList() {
  const [rowData, setRowData] = useState(schoolFacilityData);

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "facilityNameEng",
      headerName: "facility Name (English)",
      flex: 0.15,
    },
    {
      field: "facilityName",
      headerName: "Facility Name (Arabic) ",
      flex: 0.15,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="schoolFacilityStatus">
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
          <div className="schoolFacilityListGender">
            <Link to={"/settings/update-school-facility/" + params.row.id}>
              <button className="schoolFacilityListFacilityEditIcon">
                {" "}
                Edit{" "}
              </button>
            </Link>

            <Delete className="schoolFacilityListFacilityDeleteIcon" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="schoolFacilityList">
      <div className="schoolFacilityListContainer">
        <div className="schoolFacilityListTitle">
          <span className="title"> Facilities List</span>

          <Link to="/settings/create-school-facility">
            <button className="createIcon">
              <Add />
              Create Facility Type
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
