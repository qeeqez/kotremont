import {PhoneNumberButton} from "./PhoneNumberButton.tsx";

export default function Footer() {
  return (
    <div className="flex flex-row justify-around items-end space-x-4 capitalize font-black">
      <PhoneNumberButton
        href="https://wa.me/905314577870"
        text="WhatsApp"
        // className="bg-[#25D366] text-white"
      />
      <PhoneNumberButton
        href="tel:+90 (531) 4577870"
        text="+90 (531) 4577870"
        // className="bg-[#f9e11b] text-black"
      />
      <PhoneNumberButton
        href="https://t.me/vladimirsosnovsky"
        text="Telegram"
        // className="bg-[#54a9eb] text-white"
      />
    </div>
  );
}