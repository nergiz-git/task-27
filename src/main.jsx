import { createRoot } from "react-dom/client";
import Navbar from "./Components/Navbar.jsx";
import Projectsection from "./Components/Projectsection.jsx";
import Aboutsection from "./Components/Aboutsection.jsx";
import Contactsection from "./Components/Contactsection.jsx";
import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
import Image from "./Components/Image.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <Navbar />
    <Header />
    <div className="w3-content w3-padding" style={{ maxWidth: "1564px" }}>
    <Projectsection />
    <Aboutsection />
    <Contactsection />
    <Image />
    </div>
    <Footer />
  </>
);
