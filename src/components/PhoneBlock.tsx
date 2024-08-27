import {PhoneNumberButton} from "./PhoneNumberButton.tsx";
import classNames from "classnames";

interface Props {
  className?: string;
}

export default function PhoneBlock({className}: Props) {
  return (
    <div className={classNames(
      "flex flex-row justify-around items-end capitalize w-full",
      className
    )}>
      <PhoneNumberButton
        href="https://wa.me/905314577870"
        text="WhatsApp"
        icon="whatsapp"
        className="bg-[#25D366] text-white"
      />
      <PhoneNumberButton
        href="tel:+90 (531) 4577870"
        text="+90 (531) 4577870"
        forceText={true}
        className="bg-[#f9e11b] text-black"
      />
      <PhoneNumberButton
        href="https://t.me/vladimirsosnovsky"
        text="Telegram"
        icon="telegram"
        className="bg-[#54a9eb] text-white"
      />
    </div>
  );
}