import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Servicios from "./components/Servicios";
import Features from "./components/Features";
import Proceso from "./components/Proceso";
import Contacto from "./components/Contacto";
import Mapa from "./components/Mapa";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <Servicios />
            <Features />
            <Proceso />
            <Contacto />
            <Mapa />
            <Footer />
            <WhatsAppFloat />
        </>
    );
}

export default App;
