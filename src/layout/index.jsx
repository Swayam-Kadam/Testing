import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = () => {
  const [isOpen, setIsOpen] = useState(window.innerWidth >= 992);
  const toggleSidebar = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 992) setIsOpen(false);
      else setIsOpen(true);
    };

    const handleClickOutside = (e) => {
      const sidebar = document.querySelector(".sidebar_block");
      const toggleBtn = document.querySelector(".sidebar-toggle");
      if (
        sidebar &&
        !sidebar.contains(e.target) &&
        !toggleBtn?.contains(e.target) &&
        window.innerWidth < 992
      ) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={`app_layout ${isOpen ? "" : "sidebar-closed"}`}>
      <Sidebar isOpen={isOpen} />
      <div className="main_wrapper">
        <Header toggleSidebar={toggleSidebar} />
        <main className="main_content">
          <Outlet />
        </main>
        {/* <Footer /> */}
      </div>
    </div>
  );
};

export default Layout;
