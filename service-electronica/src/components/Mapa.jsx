import { siteData } from "../data";

export default function Mapa() {
    return (
        <section className="py-0">
            <div className="container-fluid px-0">
                <div className="ratio ratio-21x9">
                    <iframe
                        title="Ubicación"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        loading="lazy"
                        src={siteData.address.mapEmbed}
                    ></iframe>
                </div>
            </div>
        </section>
    );
}
