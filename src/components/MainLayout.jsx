import React from "react";
import BottomNavigation from "./BottomNavigation";
import Navbar from "./Navbar";

const MainLayout = ({ children, title, showNavigation = true }) => {
  return (
    <div className=" bg-white">
      <Navbar />

      <main
        className={`${showNavigation ? "pb-15" : ""} ${!title ? "pt-0" : ""} p-5`}
      >
        {children}
      </main>

      {showNavigation && <BottomNavigation />}
    </div>
  );
};

export default MainLayout;
