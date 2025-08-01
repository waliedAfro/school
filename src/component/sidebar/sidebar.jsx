import "./sidebar.css";
import {
  Home,
  StackedBarChart,
  Settings,
  School,
  Dashboard,
  Map,
  PersonAdd,
  Summarize,
  SchoolOutlined,
  Search,
  Add,
} from "@mui/icons-material";
import { NavLink } from "react-router-dom";
export default function Sidebar({ isOpen, onToggle }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      {/* Mobile toggle button */}
      <button className="sidebarToggle" onClick={onToggle}>
        ☰
      </button>

      <nav className="sidebar-nav">
        <div className="navTitle">
          <Home className="navTitleIcon" />
          <span className="navTitleItem">Home</span>
        </div>

        <NavLink to="/" end className="sidebar-link">
          <div className="navLinkItem">
            <Dashboard />
            <span className="linkItemName">Dashboard</span>
          </div>
        </NavLink>

        <div className="navTitle">
          <Settings className="navTitleIcon" />
          <span className="navTitleItem">Settings</span>
        </div>

        <NavLink to="/states" className="sidebar-link">
          <div className="navLinkItem">State</div>
        </NavLink>

        <NavLink to="/localties" className="sidebar-link">
          <div className="navLinkItem">Locality</div>
        </NavLink>

        <NavLink to="/districts" className="sidebar-link">
          <div className="navLinkItem">District</div>
        </NavLink>

        <NavLink to="/settings/school-types" className="sidebar-link">
          <div className="navLinkItem">School Type</div>
        </NavLink>

        <NavLink to="/settings/school-categories" className="sidebar-link">
          <div className="navLinkItem">School Category</div>
        </NavLink>

        <NavLink to="/settings/school-genders" className="sidebar-link">
          <div className="navLinkItem">School Gender</div>
        </NavLink>

        <NavLink to="/settings/school-models" className="sidebar-link">
          <div className="navLinkItem">School Model</div>
        </NavLink>

        <NavLink to="/settings/school-facilities" className="sidebar-link">
          <div className="navLinkItem">Facility Type</div>
        </NavLink>

        <NavLink to="/settings/levels" className="sidebar-link">
          <div className="navLinkItem">Levels </div>
        </NavLink>

        <div className="navTitle">
          <SchoolOutlined className="navTitleIcon" />
          <span className="navTitleItem">School </span>
        </div>

        <NavLink to="/school/add-school" className="sidebar-link">
          <Add className="navTitleIcon" />
          <div className="navLinkItem">Add School</div>
        </NavLink>

        <NavLink to="/employees" className="sidebar-link">
          <Search className="navTitleIcon" />
          <div className="navLinkItem">search</div>
        </NavLink>

        <div className="navTitle">
          <PersonAdd className="navTitleIcon" />
          <span className="navTitleItem">personel</span>
        </div>

        <NavLink to="/employees" className="sidebar-link">
          <div className="navLinkItem">Employees</div>
        </NavLink>

        <div className="navTitle">
          <Summarize className="navTitleIcon" />
          <span className="navTitleItem">Reports</span>
        </div>

        <NavLink to="/reports" className="sidebar-link">
          <div className="navLinkItem">Reports</div>
        </NavLink>
      </nav>
    </aside>
  );
}
