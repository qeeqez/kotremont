import logo from '/logo.svg'
import Header from "./components/Header.tsx";
import TypesOfWorks from "./components/TypesOfWorks.tsx";
import OurServicesBlock from "./components/OurServicesBlock.tsx";
import WarrantyBlock from "./components/WarrantyBlock.tsx";
import PhoneBlock from "./components/PhoneBlock.tsx";

export function App() {
  return (
    <div className="flex flex-col justify-center items-center font-sans pb-4 space-y-10">
      <Header className="pt-20"/>
      <img src={logo} className="h-48" alt="KotRemont Logo"/>
      <PhoneBlock className="sticky top-0 z-10"/>
      <TypesOfWorks/>
      <p className="text-lg font-bold">📍Работаем в Анталии</p>
      <OurServicesBlock/>
      <WarrantyBlock/>
    </div>
  )
}
