import Card from "./Card";

export default function CardList() {
  const cards = [
    { title: "Киберграмотность и основы цифровой безопасности", text: "3–5 классы", fiction: "Очно / Онлайн" },
    { title: "Безопасность в интернете: как защитить себя и данные", text: "5–7 классы", fiction: "Очно / Онлайн" },
    { title: "Этика хакера: введение в кибербезопасность", text: "6–8 классы", fiction: "Очно / Онлайн" },
    { title: "Основы криптографии и шифрования данных", text: "7–9 классы", fiction: "Очно / Онлайн" },
    { title: "Тестирование на проникновение (Pentest)", text: "8–11 классы", fiction: "Очно / Онлайн" },
    { title: "Безопасность веб-приложений и защита от атак", text: "9–11 классы", fiction: "Очно / Онлайн" },
    { title: "Цифровая криминалистика и расследование инцидентов", text: "9–11 классы", fiction: "Очно / Онлайн" },
    { title: "Корпоративная и прикладная информационная безопасность", text: "10–11 классы", fiction: "Очно / Онлайн" },
  ];

  return (
    <section className="container max-w-6xl mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold py-6">Курсы программирования</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <Card key={i} title={card.title} text={card.text} fiction={card.fiction}/>
        ))}
      </div>
    </section>
  );
}
