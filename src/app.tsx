import logo from '/logo.svg'
import Header from "./components/Header.tsx";
import TypesOfWorks from "./components/TypesOfWorks.tsx";
import OurServicesBlock from "./components/OurServicesBlock.tsx";
import PhoneBlock from "./components/PhoneBlock.tsx";
import ReviewGallery from "./components/review/ReviewGallery.tsx";
import OurAdvantagesBlock from "./components/OurAdvantagesBlock.tsx";

export function App() {
  return (
    <div className="flex flex-col w-screen overflow-x-hidden justify-center items-center font-sans py-4 space-y-10">
      <Header className="pt-16"/>
      <img src={logo} className="w-64 h-48" alt="KotRemont Logo"/>
      <PhoneBlock className="sticky top-0 z-10"/>
      <TypesOfWorks/>
      <p className="text-xl font-bold mr-4">📍 Работаем в Анталии</p>
      <OurAdvantagesBlock/>
      <ReviewGallery/>
      <OurServicesBlock/>
      <PhoneBlock className="sticky top-0 z-10"/>
    </div>
  )
}
