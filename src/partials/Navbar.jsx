
export default function Navbar() {
  const menuItems = [
    { path: '/', label: 'فروشگاه' },
    { path: '/cart', label: 'سبد خرید' },
    { path: '/favorite', label: 'لیست محبوب' },
    { path: '/orders', label: 'سفارشات' },
    { path: '/contact-us', label: 'تماس با ما' },
  ]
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