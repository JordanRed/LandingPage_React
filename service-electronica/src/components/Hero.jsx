import { siteData } from "../data";

const handleAnchor = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

export default function Hero() {
    return (
        <section className="hero-section" id="inicio">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <h1 className="hero-title">
                            {siteData.tagline.split("Equipos")[0]}
                            <span>Equipos Electrónicos</span>
                        </h1>
                        <p className="hero-subtitle">{siteData.description}</p>
                        <div className="d-flex gap-3 flex-wrap">
                            <a
                                href="#contacto"
                                onClick={(e) => handleAnchor(e, "#contacto")}
                                className="btn btn-primary-custom"
                            >
                                <i className="fa-regular fa-calendar-check me-2"></i>
                                Solicitar Cotización
                            </a>
                            <a
                                href="#servicios"
                                onClick={(e) => handleAnchor(e, "#servicios")}
                                className="btn btn-outline-custom"
                            >
                                <i className="fa-solid fa-grid me-2"></i>Ver
                                Servicios
                            </a>
                        </div>
                        <div className="mt-4 d-flex gap-4">
                            {siteData.stats.map((stat) => (
                                <div key={stat.label}>
                                    <h4 className="text-white fw-bold">
                                        {stat.value}
                                    </h4>
                                    <p className="text-white-50">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="col-lg-6 text-center mt-5 mt-lg-0">
                        <div className="position-relative">
                            <img
                                src="images/hero.jpg"
                                alt="Técnico reparando"
                                className="img-fluid rounded-4 shadow-lg"
                            />
                            <div className="position-absolute bottom-0 start-0 bg-white p-3 rounded shadow-lg m-3">
                                <div className="d-flex align-items-center">
                                    <div className="bg-success rounded-circle p-2 me-2">
                                        <i className="fa-solid fa-check text-white"></i>
                                    </div>
                                    <div>
                                        <small className="fw-bold">
                                            Diagnóstico Gratis
                                        </small>
                                        <small className="text-muted d-block">
                                            En todas las reparaciones
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
