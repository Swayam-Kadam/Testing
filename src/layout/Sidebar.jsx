import { Link, useLocation } from "react-router-dom";
import { sidebarMenuItems } from "@/constants/ConstantConfig";
import { IssueEscalatorLogo } from "@/constants/images";

const Sidebar = ({ isOpen }) => {
  const location = useLocation();

  return (
    <>
      <aside className={`sidebar_block ${isOpen ? "open" : "closed"}`}>
        <div className="sidebar_title">
          <img src={IssueEscalatorLogo} alt="Logo" className="sidebar_logo" />
          {/* <span className="sidebar_label">Issue Escalator</span> */}
        </div>
        <div className="sidebar_content">
          {sidebarMenuItems?.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className={`sidebar_item ${
                location.pathname === item.link ? "active" : ""
              }`}
              title={item.text}
            >
              <item.icon className="icon" />
              <span className="label">{item.text}</span>
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
