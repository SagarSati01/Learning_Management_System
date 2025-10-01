import { useLocation } from "react-router-dom";
import Footer from "./Footer";

const FooterWrapper = () => {
  const location = useLocation();

  const isHome = location.pathname === "/" || location.pathname==="/about";

  return <Footer type={isHome ? "extended" : "minimal"} />;

};

export default FooterWrapper;
