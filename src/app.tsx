import logo from '/logo.svg'
import Header from "./components/Header.tsx";
import PhoneNumberBlock from "./components/PhoneNumberBlock.tsx";
import ParagraphTypesOfBuilding from "./components/ParagraphTypesOfBuildings.tsx";

export function App() {
  return (
    <div className="flex flex-col justify-center items-center font-sans space-y-10 h-screen p-8 mx-0 w-full">
      <Header/>
      <img src={logo} className="h-48" alt="KotRemont Logo"/>
      <div className="flex flex-col justify-center items-center space-y-6 w-full">
        <PhoneNumberBlock/>
        <ParagraphTypesOfBuilding/>
        {/*<p className="text-lg font-bold">📍Работаем в Анталии</p>*/}
      </div>
    </div>
  )
}
