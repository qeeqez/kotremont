import logo from '/logo.svg'
import './app.css'

export function App() {
  return (
      <>
          <h1>КотРемонт без забот</h1>
          <div>
              <img src={logo} className="logo" alt="KotRemont Logo"/>
          </div>
          <h2>+90 (531) 4577870</h2>
          <div>WhatsApp | Telegram | Viber</div>
          <h3>📍Работаем в Анталии</h3>
      </>
  )
}
