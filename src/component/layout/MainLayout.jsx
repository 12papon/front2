import { Outlet } from "react-router";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

const MainLayout = () => {
  return (
    <>
      <section>
        <Navbar />
      </section>
      <section className="pt-20 min-h-screen ">
        <Outlet />
      </section>
      <section>
        <Footer />
      </section>
    </>
  );
};

export default MainLayout;
