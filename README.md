# Service Electrónica

Landing page de servicio técnico de reparación de equipos electrónicos, migrada a **React 19** con **Vite**.

## Stack

- React 19
- Vite 8
- Bootstrap 5 + Bootstrap Icons
- Font Awesome 6
- OpenStreetMap (embed)

## Estructura del proyecto

```
service-electronica/
├── public/
│   ├── images/            # Imágenes del sitio
│   ├── vendor/            # Bootstrap, íconos y fuentes
│   └── style.css          # Estilos personalizados
├── src/
│   ├── components/        # Componentes de cada sección
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Servicios.jsx
│   │   ├── Features.jsx
│   │   ├── Proceso.jsx
│   │   ├── Contacto.jsx
│   │   ├── Mapa.jsx
│   │   ├── Footer.jsx
│   │   └── WhatsAppFloat.jsx
│   ├── hooks/             # Custom hooks
│   │   ├── useScrolled.js
│   │   └── useFadeIn.js
│   ├── data.js            # ⭐ Todos los datos editables
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
└── package.json
```

## Instalación local

```bash
cd service-electronica
npm install
npm run dev
```

El sitio quedará disponible en `http://localhost:5173`.

## Scripts disponibles

| Comando           | Descripción                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo         |
| `npm run build`   | Genera el build de producción en `dist/` |
| `npm run preview` | Sirve el build localmente                |
| `npm run lint`    | Ejecuta ESLint                           |

## Datos editables

Toda la información personal y de contacto se centraliza en [`src/data.js`](./service-electronica/src/data.js). Para modificar nombre, teléfono, dirección, email, servicios, etc., editá ese único archivo.

Campos principales:

- `siteData.brand` — Nombre de la marca
- `siteData.whatsapp.number` y `.display` — Número de WhatsApp
- `siteData.email` — Email de contacto
- `siteData.address` — Dirección y embed del mapa
- `siteData.services` — Lista de servicios
- `siteData.stats` — Estadísticas del hero
- `siteData.year` — Año del footer

## Despliegue

Después de correr `npm run build`, la carpeta `dist/` contiene los archivos estáticos listos para subir a cualquier hosting (GitHub Pages, Netlify, Vercel, etc.).

### GitHub Pages

1. En `vite.config.js` agregar `base: '/nombre-del-repo/'`
2. Instalar `gh-pages`: `npm i -D gh-pages`
3. Agregar en `package.json`:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
4. Ejecutar `npm run build && npm run deploy`

## Licencia

Proyecto privado. Todos los derechos reservados.
