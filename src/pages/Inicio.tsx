import { FullscreenBannerSlider } from "../components/features/SwiperBanner";
import ContactoSection from "../components/sections/ContactoSection";
import NosotrosSection from "../components/sections/NosotrosSection";
import ServiciosSection from "../components/sections/ServiciosSection";

export default function Inicio() {
  return (
    <div>
      <FullscreenBannerSlider />
      <NosotrosSection />

      <div className="relative w-full bg-gradient-to-r from-amber-500 to-red-500 py-20 px-2">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative flex flex-col gap-5 items-center justify-center text-center px-2">
          <h3 className="font-bold text-white text-4xl">¿Listo para comenzar a viajar?</h3>
          <p className="text-white text-lg max-w-2xl">
            Convierte tus viajes en realidad. Contáctanos hoy y descubre cómo podemos ayudarte a
            disfrutar de tus vacaciones.
          </p>
          <button className="px-4 py-2 bg-white bg-opacity-10 hover:bg-opacity-20 transition-all duration-300 rounded-xl text-white text-sm font-bold">
            Contáctanos
          </button>
        </div>
      </div>

      <ServiciosSection />
      {/* <ContactoSection /> */}
    </div>
  );
}
