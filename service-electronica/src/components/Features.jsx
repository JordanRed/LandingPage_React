import { siteData } from "../data";
import { useFadeIn } from "../hooks/useFadeIn";

function FeatureItem({ feature }) {
    const ref = useFadeIn();
    return (
        <div className="col-md-6 col-lg-3">
            <div className="feature-item fade-in" ref={ref}>
                <div className="feature-icon">
                    <i className={feature.icon}></i>
                </div>
                <h5>{feature.title}</h5>
                <p>{feature.description}</p>
            </div>
        </div>
    );
}

export default function Features() {
    return (
        <section className="features-section" id="nosotros">
            <div className="container">
                <div className="section-title">
                    <h2>¿Por Qué Elegirnos?</h2>
                    <p>
                        Nuestra prioridad es la satisfacción del cliente y la
                        calidad en cada trabajo realizado.
                    </p>
                </div>
                <div className="row">
                    {siteData.features.map((feature) => (
                        <FeatureItem feature={feature} key={feature.title} />
                    ))}
                </div>
            </div>
        </section>
    );
}
