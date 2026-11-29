
const items = [
    { title: 'discount', 'icon': 'currency-dollar' },
    { title: '80% off', 'icon': 'percent' },
    { title: 'shipping free', 'icon': 'truck' },
    { title: 'Mother-day', 'icon': 'person-standing-dress' },
    { title: 'Gold', 'icon': 'coin' },
    { title: 'Grocery', 'icon': 'fork-knife' },
    { title: 'Black Friday', 'icon': 'volume-off-fill' },
    { title: 'Vip', 'icon': 'person-arms-up' },
    { title: 'Hot Sale', 'icon': 'wallet' },
    { title: 'Read More', 'icon': 'three-dots' },
]

export default function Circles() {
    return (
        <div className="d-flex flex-row justify-content-between align-items-center gap-5">
            {items.map((item) => {
                return (
                    <div key={item.title} className="d-flex flex-col justify-content-center align-items-center">
                        <i className={`fs-2 bi bi-${item.icon}`}></i>
                        <p className="fs-6">{item.title}</p>
                    </div>
                );
            })}
        </div>
    )
}
