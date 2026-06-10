import { useState } from "react";
import { siteData } from "../data";
import { useScrolled } from "../hooks/useScrolled";

const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
    const scrolled = useScrolled();
    const [open, setOpen] = useState(false);

    const handleAnchor = (e, href) => {
        e.preventDefault();
        setOpen(false);
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const classes = ["navbar", "navbar-expand-lg", "fixed-top"];
    if (scrolled) classes.push("scrolled");
    if (open) classes.push("mobile-open");

    return (
        <nav className={classes.join(" ")} id="navbar">
            <div className="container">
                <a
                    className="navbar-brand"
                    href="#inicio"
                    onClick={(e) => handleAnchor(e, "#inicio")}
                >
                    <i className="fa-solid fa-screwdriver-wrench"></i>{" "}
                    {siteData.brand}
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div
                    className={`collapse navbar-collapse${open ? " show" : ""}`}
                    id="navbarNav"
                >
                    <ul className="navbar-nav ms-auto">
                        {links.map((link) => (
                            <li className="nav-item" key={link.href}>
                                <a
                                    className="nav-link"
                                    href={link.href}
                                    onClick={(e) => handleAnchor(e, link.href)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
