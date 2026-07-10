import React from "react";
import Footer from "./Footer";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="layout-wrapper">
      <div className="layout-content">{children}</div>
      <Footer />
    </div>
  );
}

export default Layout;