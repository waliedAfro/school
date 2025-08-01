import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import "./create-school.css";
import CreateHomeTab from "./create-home-tab";
import CreateAddressTab from "./create-address-tab";
import CreateRegistrationTab from "./create-registeration-tab";
import CreateOwnerTab from "./create-owner-tab";
import CreateStaffTab from "./create-staff-tab";
import CreateFacilityTab from "./create-facility-tab";

export default function CreateSchool() {
  const [value, setValue] = React.useState("home");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div className="school">
      <Box sx={{ width: "100%" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          textColor="secondary"
          indicatorColor="secondary"
          aria-label="secondary tabs example"
        >
          <Tab value="home" label="Home">
            <CreateHomeTab />
          </Tab>

          <Tab value="address" label="Address">
            <CreateHomeTab />
          </Tab>
          <Tab value="registration" label="Registration" />
          <Tab value="facility" label="facility" />
          <Tab value="owner" label="Owner" />
          <Tab value="staff" label="Staff" />
          <Tab value="attach" label="Attachment" />
          <Tab value="approval" label="Approval" />
        </Tabs>

        {/* Tab content rendering */}
        <Box sx={{ mt: 2 }}>
          {value === "home" && <CreateHomeTab />}
          {value === "address" && <CreateAddressTab />}
          {value === "registration" && <CreateRegistrationTab />}
          {value === "facility" && <CreateFacilityTab />}
          {value === "owner" && <CreateOwnerTab />}
          {value === "staff" && <CreateStaffTab />}
          {value === "attach" && <div>Attachment Tab Content</div>}
          {value === "approval" && <div>Approval Tab Content</div>}
        </Box>
      </Box>
    </div>
  );
}
