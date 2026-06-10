import { useState } from "react";
import { siteData, whatsappLink } from "../data";

const initialForm = {
    name: "",
    phone: "",
    email: "",
    equipment: "",
    message: "",
};

export default function Contacto() {
    const [form, setForm] = useState(initialForm);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setForm(initialForm);
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <section className="contact-section" id="contacto">
            <div className="container">
                <div className="section-title">
                    <h2>Contáctanos</h2>
                    <p>
                        ¿Tienes algún equipo que necesita reparación?
                        Escríbenos y te respondemos.
                    </p>
                </div>
                <div className="row g-4">
                    <div className="col-lg-5">
                        <div className="contact-form">
                            <h4 className="mb-4">Solicitar Cotización</h4>
                            <form id="contactForm" onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Nombre completo
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Tu nombre"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Teléfono
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Tu teléfono"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Tu email"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Tipo de equipo
                                    </label>
                                    <select
                                        name="equipment"
                                        value={form.equipment}
                                        onChange={handleChange}
                                        className="form-select"
                                    >
                                        <option value="">
                                            Selecciona una opción
                                        </option>
                                        {siteData.equipmentTypes.map((eq) => (
                                            <option
                                                key={eq.value}
                                                value={eq.value}
                                            >
                                                {eq.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Describe el problema
                                    </label>
                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        className="form-control"
                                        rows="4"
                                        placeholder="Describe qué le pasa a tu equipo..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary-custom w-100"
                                >
                                    <i className="fa-solid fa-paper-plane me-2"></i>
                                    Enviar Solicitud
                                </button>
                                {submitted && (
                                    <div className="alert alert-success mt-3 mb-0">
                                        ¡Gracias por contactarnos! Te
                                        responderemos en breve.
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="h-100 d-flex flex-column justify-content-center">
                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>
                                <div>
                                    <h6 className="mb-0">Dirección</h6>
                                    <p className="mb-0 text-muted">
                                        {siteData.address.full}
                                    </p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <i className="fa-brands fa-whatsapp"></i>
                                </div>
                                <div>
                                    <h6 className="mb-0">WhatsApp</h6>
                                    <p className="mb-0 text-muted">
                                        {siteData.whatsapp.display}
                                    </p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <i className="fa-regular fa-envelope"></i>
                                </div>
                                <div>
                                    <h6 className="mb-0">Email</h6>
                                    <p className="mb-0 text-muted">
                                        {siteData.email}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="bg-light rounded-4 p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center">
                            <i className="fa-regular fa-comments display-4 text-primary mb-3"></i>
                            <h5>Atención Online</h5>
                            <p className="text-muted mb-3">
                                Chatea con nosotros en WhatsApp para consultas
                                rápidas
                            </p>
                            <a
                                href={whatsappLink(siteData.whatsapp.number)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-success"
                            >
                                <i className="fa-brands fa-whatsapp me-2"></i>
                                Iniciar Chat
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
