import { menuItems } from "@/services/menu_items";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-primary d-flex flex-row justify-content-between align-items-center">
      <div className="d-flex flex-row justify-content-center align-items-center gap-5">
        {menuItems.map((item) => (
          <div key={item.path}>
            <Link className="navbar-item" to={item.path}>
              {item.label}
            </Link>
          </div>
        ))}
      </div>
      <div className="btn-white">
        <Link to='/login'>
          ناحیه کاربری
        </Link>
      </div>
    </div>
  )
}