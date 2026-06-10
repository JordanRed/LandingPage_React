import { siteData } from "../data";

const quickLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#contacto", label: "Contacto" },
];

const handleAnchor = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-4">
                        <div className="footer-logo">
                            <i className="fa-solid fa-screwdriver-wrench"></i>{" "}
                            {siteData.brand}
                        </div>
                        <p className="text-white-50 mb-4">
                            Tu servicio técnico de confianza para la reparación
                            de equipos electrónicos.
                        </p>
                    </div>
                    <div className="col-lg-4">
                        <h5 className="mb-4">Enlaces Rápidos</h5>
                        <ul className="list-unstyled">
                            {quickLinks.map((link) => (
                                <li className="mb-2" key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={(e) =>
                                            handleAnchor(e, link.href)
                                        }
                                        className="text-white-50 text-decoration-none"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="col-lg-4">
                        <h5 className="mb-4">Servicios</h5>
                        <ul className="list-unstyled">
                            {siteData.services.map((service) => (
                                <li className="mb-2" key={service.id}>
                                    <span className="text-white-50">
                                        {service.title}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom text-center">
                    <p className="mb-0 text-white-50">
                        &copy; {siteData.year} {siteData.brand}. Todos los
                        derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
