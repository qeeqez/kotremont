import logo from '/logo.svg'
import './app.css'
import {PhoneNumberButton} from "./components/PhoneNumberButton.tsx";

export function App() {
  return (
    <div className="flex flex-col justify-center font-sans space-y-10 h-screen">
      <div className="flex flex-col justify-center space-y-2">
        <p className="text-4xl font-black uppercase">Кот Ремонт</p>
        <div className="flex flex-col justify-center space-y-0">
          <p className="text-xl font-bold capitalize">Ремонт Без Хлопот</p>
          <p className="text-base">Вы озвучиваете проблему, мы ее решаем!</p>
        </div>
      </div>
      <img src={logo} className="h-48" alt="KotRemont Logo"/>
      <div className="flex flex-col justify-center space-y-6 pt-4">
        <div className="flex flex-col justify-center space-y-1">
          <PhoneNumberButton
            href="tel:+90 (531) 4577870"
            text="+90 (531) 4577870"
            className="text-2xl capitalize font-black"
          />
          <div className="flex flex-row justify-center text-lg font-bold">
            <PhoneNumberButton href="https://wa.me/905314577870" text="WhatsApp"/>
            <div>&nbsp;|&nbsp;</div>
            <PhoneNumberButton href="https://t.me/vladimirsosnovsky" text="Telegram"/>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-bold">Косметический, капитальный ремонт и помощь по дому:</p>
          <div className="flex flex-col items-start w-30">
            <p>🏡 квартиры, виллы</p>
            <p>💼 офисы</p>
            <p>☕️ кафе и рестораны.</p>
          </div>
        </div>
        <p className="text-lg font-bold">📍Работаем в Анталии</p>
      </div>
    </div>
  )
}
