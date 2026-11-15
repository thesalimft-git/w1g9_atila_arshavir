import { menuItems } from "@/services/menu_items";

export default function Navbar() {
  return (
      <div className="bg-primary">
        <div className="d-flex flex-row justify-content-center align-items-center gap-5">
          {menuItems.map((item) => (
          <div key={item.path}>
            <a className="navbar-item" href={item.path}>
              {item.label}
            </a>
          </div>
        ))}
        </div>
      </div>
  )
}