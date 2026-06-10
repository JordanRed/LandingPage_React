import { siteData } from "../data";
import { useFadeIn } from "../hooks/useFadeIn";

function ServiceCard({ service }) {
    const ref = useFadeIn();
    return (
        <div className="col-md-6 col-lg-4">
            <div className="service-card fade-in" ref={ref}>
                <img
                    src={service.image}
                    alt={service.title}
                    className="service-image"
                />
                <div className="service-icon">
                    <i className={service.icon}></i>
                </div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                {service.badge && (
                    <span className="badge-service">{service.badge}</span>
                )}
            </div>
        </div>
    );
}

export default function Servicios() {
    return (
        <section className="py-5" id="servicios" style={{ background: "#fff" }}>
            <div className="container py-5">
                <div className="section-title">
                    <h2>Nuestros Servicios</h2>
                    <p>
                        Ofrecemos soluciones técnicas especializadas para todo
                        tipo de equipos electrónicos, con atención personalizada
                        y garantía asegurada.
                    </p>
                </div>
                <div className="row g-4">
                    {siteData.services.map((service) => (
                        <ServiceCard service={service} key={service.id} />
                    ))}
                </div>
            </div>
        </section>
    );
}
