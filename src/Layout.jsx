import MobileMenu from "./partials/MobileMenu";
import Navbar from "./partials/Navbar";

export default function Layout({ children }) {
  return (
    <div>
        <div className="d-sm-none d-md-block">
            <Navbar />
        </div>
        <div>
            {children}
        </div>
        <div className="d-sm-block d-md-none">
            <MobileMenu />
        </div>
    </div>
  )
}
