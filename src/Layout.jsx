import MobileMenu from "./partials/MobileMenu";
import Navbar from "./partials/Navbar";

export default function Layout({ children }) {
  return (
    <div>
        <div>
            <Navbar />
        </div>
        <div>
            {children}
        </div>
        <div>
            <MobileMenu />
        </div>
    </div>
  )
}
