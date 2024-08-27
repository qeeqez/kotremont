import logo from '/logo.svg'
import Header from "./components/Header.tsx";
import PhoneNumberBlock from "./components/PhoneNumberBlock.tsx";
import TypesOfWorks from "./components/TypesOfWorks.tsx";
import OurServicesBlock from "./components/OurServicesBlock.tsx";
import WarrantyBlock from "./components/WarrantyBlock.tsx";
import Footer from "./components/Footer.tsx";

export function App() {
  return (
    <div className="flex flex-col justify-center items-center font-sans px-4 pb-4 space-y-10">
      <div className="flex flex-col justify-center items-center h-screen space-y-10">
        <Header/>
        <img src={logo} className="h-48" alt="KotRemont Logo"/>
        <div className="flex flex-col justify-center items-center space-y-6">
          <PhoneNumberBlock/>
          <TypesOfWorks/>
          <p className="text-lg font-bold">📍Работаем в Анталии</p>
        </div>
      </div>
      <OurServicesBlock/>
      <WarrantyBlock/>
      <Footer/>
    </div>
  )
}
