import {createFileRoute} from "@tanstack/react-router";
import {ContactOptions, WhatsAppLink} from "@/components/ContactActions";
import {PageIntro} from "@/components/PageIntro";
import {createSeoMetadata} from "@/lib/seo";

const description =
  "Телефон, WhatsApp и Telegram компании «Кот Ремонт» в Анталии (Турция). Свяжитесь с нами, чтобы обсудить объём работ, выезд и смету.";
const quoteMessage = ["Здравствуйте! Хочу обсудить ремонт.", "Тип объекта и район Анталии:", "Какие работы нужны:", "Желаемые сроки:"].join(
  "\n"
);

export const Route = createFileRoute("/contact")({
  head: () => createSeoMetadata({title: "Кот Ремонт в Анталии — контакты и запрос сметы", description, path: "/contact"}),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageIntro
        title="Контакты"
        description="Позвоните или напишите, чтобы обсудить задачу, выезд и смету. Работаем в Анталии (Турция)."
      />
      <div className="site-width section-block page-grid">
        <section aria-labelledby="contact-channels">
          <h2 className="content-heading" id="contact-channels">
            Как связаться
          </h2>
          <ContactOptions />
          <p className="contact-note">Если список работ пока не ясен, опишите своими словами, что хотите изменить или починить.</p>
        </section>
        <aside className="dark-panel contact-quote" aria-labelledby="contact-quote-title">
          <h2 id="contact-quote-title">Что написать для сметы</h2>
          <ul>
            <li>Тип объекта и район Анталии. Например, Хурма, Лара, Коньялты, Кепез или Дошмеалты.</li>
            <li>Что нужно сделать и в каких помещениях.</li>
            <li>Желаемые сроки, если они важны.</li>
            <li>Фото или план с размерами, если есть.</li>
          </ul>
          <p>Откроется черновик сообщения. Заполните его и добавьте фотографии в WhatsApp.</p>
          <WhatsAppLink message={quoteMessage} />
        </aside>
      </div>
    </>
  );
}
