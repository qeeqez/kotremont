import logo from '/logo.svg'
import './app.css'
import {PhoneNumberButton} from "./components/PhoneNumberButton.tsx";

export function App() {
    return (
        <>
            <h1>КотРемонт без забот</h1>
            <img src={logo} className="logo" alt="KotRemont Logo"/>
            <h2><PhoneNumberButton href="tel:+90 (531) 4577870" text="+90 (531) 4577870"/></h2>
            <div style={"display: flex; justify-content: center;"}>
                <PhoneNumberButton href="https://wa.me/905314577870" text="WhatsApp"/>
                <div>&nbsp;|&nbsp;</div>
                <PhoneNumberButton href="https://t.me/vladimirsosnovsky" text="Telegram"/>
            </div>
            <h3>📍Работаем в Анталии</h3>
        </>
    )
}
