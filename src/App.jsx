import { useState } from "react";
import Sidebar from "./component/sidebar/sidebar";
import Topbar from "./component/topbar/topbar";
import "./App.css";
import Home from "./pages/home/home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmployeeList from "./pages/employee/employee-List/employee-list";
import StateList from "./pages/state/state-List/state-list";
import CreateState from "./pages/state/create-state/create-state";
import NotFound from "./pages/err-page/not-found/not-found";
import UpdateState from "./pages/state/update-state/update-state";
import LocalityList from "./pages/locality/locality-list/locality-list";
import CreateLocality from "./pages/locality/create-locality/create-locality";
import UpdateLocality from "./pages/locality/update-locality/update-locality";
import DistrictList from "./pages/district/district-list/district-list";
import CreateDistrict from "./pages/district/create-district/create-district";
import UpdateDistrict from "./pages/district/update-district/update-district";
import SchoolTypeList from "./pages/settings/shools/school-type/view-list/school-type-list";
import CreateSchoolType from "./pages/settings/shools/school-type/create/create-school-type";
import UpdateSchoolType from "./pages/settings/shools/school-type/update/update-school-type";
import SchoolCategoryList from "./pages/settings/shools/category/view-list/school-category-list";
import CreateSchoolCategories from "./pages/settings/shools/category/create/create-school-category";
import UpdateSchoolCategory from "./pages/settings/shools/category/update/update-school-category";
import SchoolGenderList from "./pages/settings/shools/gender/view-list/school-gender-list";
import CreateSchoolGender from "./pages/settings/shools/gender/create/create-school-gender";
import UpdateSchoolGender from "./pages/settings/shools/gender/update/update-school-gender";
import SchoolModelList from "./pages/settings/shools/model/view-list/school-model-list";
import CreateSchoolModel from "./pages/settings/shools/model/create/create-school-model";
import UpdateSchoolModel from "./pages/settings/shools/model/update/update-school-model";
import SchoolFacilityList from "./pages/settings/shools/facility/view-list/school-facility-list";
import CreateSchoolFacility from "./pages/settings/shools/facility/create/create-facility";
import UpdateSchoolFacility from "./pages/settings/shools/facility/update/update-facility";
import LevelList from "./pages/settings/shools/level/view-list/level-list";
import CreateLevel from "./pages/settings/shools/level/create/create-level";
import UpdateLevel from "./pages/settings/shools/level/update/update-level";
import CreateSchool from "./pages/school/create/create-school";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <Router>
      <div className="main">
        <Topbar />
        <div className="container">
          <Sidebar
            isOpen={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
          />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/states" element={<StateList />} />
            <Route path="/createState" element={<CreateState />} />
            <Route path="/state/:stateID" element={<UpdateState />} />
            <Route path="/localties" element={<LocalityList />} />
            <Route path="/createLocality" element={<CreateLocality />} />
            <Route path="/locality/:localityID" element={<UpdateLocality />} />
            <Route path="/districts" element={<DistrictList />} />
            <Route path="/createDistrict" element={<CreateDistrict />} />
            <Route path="/district/:districtID" element={<UpdateDistrict />} />
            <Route path="/settings/school-types" element={<SchoolTypeList />} />
            <Route
              path="/settings/create-school-types"
              element={<CreateSchoolType />}
            />
            <Route
              path="/settings/update-school-types/:school-typeID"
              element={<UpdateSchoolType />}
            />
            // categories
            <Route
              path="/settings/school-categories"
              element={<SchoolCategoryList />}
            />
            <Route
              path="/settings/create-school-categories"
              element={<CreateSchoolCategories />}
            />
            <Route
              path="/settings/update-school-category/:school-categoryID"
              element={<UpdateSchoolCategory />}
            />
            // end categories //Gender
            <Route
              path="/settings/school-genders"
              element={<SchoolGenderList />}
            />
            <Route
              path="/settings/create-school-genders"
              element={<CreateSchoolGender />}
            />
            <Route
              path="/settings/update-school-gender/:school-genderID"
              element={<UpdateSchoolGender />}
            />
            //end Gender // model
            <Route
              path="/settings/school-models"
              element={<SchoolModelList />}
            />
            <Route
              path="/settings/create-school-model"
              element={<CreateSchoolModel />}
            />
            <Route
              path="/settings/update-school-model/:school-modelID"
              element={<UpdateSchoolModel />}
            />
            // end model //facility
            <Route
              path="/settings/school-facilities"
              element={<SchoolFacilityList />}
            />
            <Route
              path="/settings/create-school-facility"
              element={<CreateSchoolFacility />}
            />
            <Route
              path="/settings/update-school-facility/:facilityID"
              element={<UpdateSchoolFacility />}
            />
            //end facility // level
            <Route path="/settings/levels" element={<LevelList />} />
            <Route path="/settings/create-level" element={<CreateLevel />} />
            <Route
              path="/settings/update-level/:levelID"
              element={<UpdateLevel />}
            />
            // end level // school
            <Route path="/school/add-school" element={<CreateSchool />} />
            // end
            <Route path="/employees" element={<EmployeeList />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
