import { Outlet } from "react-router";
import Navbar from "./components/Navbar";

const DashboardLayout = () => {
  return (
    <>
      <Navbar />
      <main id="root" className="flex">
        <Outlet />
      </main>
    </>
  );
};

export default DashboardLayout;
