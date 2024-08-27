import {PhoneNumberButton} from "./PhoneNumberButton.tsx";

export default function PhoneNumberBlock() {
  return (
    <div className="flex flex-col justify-center items-center space-y-1">
      <PhoneNumberButton
        href="tel:+90 (531) 4577870"
        text="+90 (531) 4577870"
        className="text-2xl capitalize font-black"
      />
      <div className="flex flex-row text-lg font-bold">
        <PhoneNumberButton href="https://wa.me/905314577870" text="WhatsApp"/>
        <div>&nbsp;|&nbsp;</div>
        <PhoneNumberButton href="https://t.me/vladimirsosnovsky" text="Telegram"/>
      </div>
      <p className="text-lg font-bold">📍Работаем в Анталии</p>
    </div>
  )
}