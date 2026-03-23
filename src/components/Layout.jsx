import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { ScrollToTop } from "./utils";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main style={{ paddingTop: 80 }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
