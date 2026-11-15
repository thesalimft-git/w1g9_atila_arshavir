import { menuItems } from "@/services/menu_items";

export default function MobileMenu() {
  return (
    <div className="fixed bottom-0 w-100 py-20  mx-auto">
      <div className="px-30 py-10">
        <div className="d-flex flex-row justify-content-between border-primary bg-secondary rounded-pill px-15 py-10">
          {menuItems.map((item) => (
            <div key={item.path}>
              <a href={item.path}>
                <i className={`bi fs-2 bi-${item.icon}`}></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
