import { useState } from "react";
import { schoolFacilityTabData } from "../../../service/dummies";
import "./create-school.css";
import { DataGrid } from "@mui/x-data-grid/DataGrid";
import { Link } from "react-router-dom";
import { Add, Delete, ToggleOn, ToggleOff } from "@mui/icons-material";
export default function CreateFacilityTab() {
  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.05,
    },
    {
      field: "facilityNameEng",
      headerName: "Facility Name ",
      flex: 0.15,
      renderCell: (params) => {
        return params.row.facility.facilityNameEng;
      },
    },

    {
      field: "quantity",
      headerName: "Quantity",
      flex: 0.15,
    },

    {
      field: "action",
      headerName: "Action",
      flex: 0.15,
      renderCell: (params) => {
        return (
          <div className="schoolFacilityListGender">
            <Delete className="schoolFacilityListFacilityDeleteIcon" />
          </div>
        );
      },
    },
  ];
  const [rowData, setRowData] = useState(schoolFacilityTabData);
  return (
    <div className="school-home">
      <div className="school-form-container">
        <div className="schoolFacilityListTitle">
          <span className="title"> Facilities List</span>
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
