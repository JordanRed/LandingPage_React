import { siteData } from "../data";

function Step({ step }) {
    return (
        <div className="col-md-3">
            <div className="text-center">
                <div
                    className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{
                        width: "80px",
                        height: "80px",
                        fontSize: "2rem",
                        fontWeight: "700",
                    }}
                >
                    {step.step}
                </div>
                <h5 className="mt-3">{step.title}</h5>
                <p className="text-muted">{step.description}</p>
            </div>
        </div>
    );
}

export default function Proceso() {
    return (
        <section className="py-5" style={{ background: "#fff" }}>
            <div className="container py-5">
                <div className="section-title">
                    <h2>¿Cómo Trabajamos?</h2>
                    <p>
                        Un proceso simple y transparente para que recuperes tus
                        equipos rápidamente
                    </p>
                </div>
                <div className="row g-4">
                    {siteData.process.map((step) => (
                        <Step step={step} key={step.step} />
                    ))}
                </div>
            </div>
        </section>
    );
}
