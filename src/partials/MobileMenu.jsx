export default function MobileMenu() {
  return (
    <div className="fixed bottom-0 w-100 py-20  mx-auto">
      <div className="px-30 py-10">
        <div className="d-flex flex-row justify-content-between border-primary bg-secondary rounded-pill px-15 py-10">
          <div>
            <a href="">
              <i className="bi fs-2 bi-shop"></i>
            </a>
          </div>
          <div>
            <i className="bi fs-2 bi-basket"></i>
          </div>
          <div>
            <i className="bi fs-2 bi-heart"></i>
          </div>
          <div>
            <i className="bi fs-2 bi-list-ul"></i>
          </div>
          <div>
            <i className="bi fs-2 bi-headset"></i>
          </div>
        </div>
      </div>
    </div>
  )
}
