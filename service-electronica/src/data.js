export const siteData = {
    brand: "Service Electrónica",
    owner: "Service",
    tagline: "Reparación Profesional de Equipos Electrónicos",
    description:
        "Servicio técnico especializado en TVs LED/LCD, Monitores, Audio, Notebooks y PCs. Diagnóstico preciso, repuestos originales y garantía en cada reparación.",
    year: 2026,

    whatsapp: {
        number: "5491111111111",
        display: "+54 11 11111111",
    },

    email: "service@hotmail.com",

    address: {
        line1: "Calle Falsa 1234",
        line2: "CABA",
        full: "Calle Falsa 1234, CABA",
        mapEmbed:
            "https://www.openstreetmap.org/export/embed.html?bbox=-58.58259274785967,-34.53085348830884,-58.562592747859665,-34.51085348830884&layer=mapnik",
    },

    stats: [
        { value: "5000+", label: "Equipos Reparados" },
        { value: "15+", label: "Años de Experiencia" },
        { value: "98%", label: "Clientes Satisfechos" },
    ],

    services: [
        {
            id: "tv",
            title: "Televisión LED y LCD",
            description:
                "Reparación de pantallas, cambio de paneles, solución de problemas de imagen, sonido y fuente de alimentación.",
            image: "images/tv.jpg",
            icon: "fa-solid fa-tv",
            badge: "Más Popular",
        },
        {
            id: "monitor",
            title: "Monitores",
            description:
                "Reparación de monitores PC y componentes electrónicos.",
            image: "images/monitor.jpg",
            icon: "fa-solid fa-desktop",
        },
        {
            id: "audio",
            title: "Audio",
            description:
                "Reparación de equipos de sonido, amplificadores, minicomponentes de todas las marcas.",
            image: "images/audio.jpg",
            icon: "fa-solid fa-volume-high",
        },
        {
            id: "notebook",
            title: "Notebooks",
            description: "Diagnóstico y reparación de laptops.",
            image: "images/notebook.jpg",
            icon: "fa-solid fa-laptop",
        },
        {
            id: "pc",
            title: "PC de Escritorio",
            description:
                "Mantenimiento, upgrade, reparación de fuentes y sistemas a nuevo.",
            image: "images/pc.jpg",
            icon: "fa-solid fa-computer",
        },
        {
            id: "otros",
            title: "Otros Servicios",
            description: "Consulta por el tuyo.",
            image: "images/otros.jpg",
            icon: "fa-solid fa-gear",
            badge: "Variedad",
        },
    ],

    features: [
        {
            title: "Diagnóstico",
            description:
                "Evaluación gratuita, teniendo en cuenta la disponibilidad de repuestos.",
            icon: "fa-regular fa-clock",
        },
        {
            title: "Garantía",
            description: "Todas nuestras reparaciones incluyen garantía de 3 meses",
            icon: "fa-solid fa-shield-halved",
        },
        {
            title: "Técnico Certificado",
            description: "Más de 15 años de experiencia en el sector",
            icon: "fa-solid fa-user-check",
        },
        {
            title: "Precios Justos",
            description: "Presupuesto sin costos ocultos",
            icon: "fa-solid fa-dollar-sign",
        },
    ],

    process: [
        {
            step: 1,
            title: "Recibo el Equipo",
            description: "Trae tu equipo",
        },
        {
            step: 2,
            title: "Diagnóstico",
            description: "Realizamos una evaluación técnica completamente gratuita",
        },
        {
            step: 3,
            title: "Presupuesto",
            description: "Te informamos el costo y tiempo estimado de reparación",
        },
        {
            step: 4,
            title: "Reparación",
            description: "Arreglamos tu equipo y lo entregamos funcionando",
        },
    ],

    equipmentTypes: [
        { value: "tv", label: "Televisión LED/LCD" },
        { value: "monitor", label: "Monitor" },
        { value: "audio", label: "Equipo de Audio" },
        { value: "notebook", label: "Notebook" },
        { value: "pc", label: "PC de Escritorio" },
        { value: "otro", label: "Otro" },
    ],
};

export const whatsappLink = (number) => `https://wa.me/${number}`;
