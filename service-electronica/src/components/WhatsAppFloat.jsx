import { siteData, whatsappLink } from "../data";

export default function WhatsAppFloat() {
    return (
        <a
            href={whatsappLink(siteData.whatsapp.number)}
            className="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
        >
            <i className="fa-brands fa-whatsapp"></i>
        </a>
    );
}
