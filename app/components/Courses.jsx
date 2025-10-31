import Link from "next/link";

export default function Courses() {
  const data = [
    { slug: "cyber-basics", title: "Основы кибербезопасности", level: "7–8 классы", price: "5 900₽" },
    { slug: "ethical-hacking", title: "Этичный хакинг и защита систем", level: "9–11 классы", price: "6 900₽" },
    { slug: "internet-safety", title: "Безопасность в интернете и соцсетях", level: "7–9 классы", price: "5 900₽" },
    { slug: "cryptography", title: "Введение в криптографию", level: "10–11 классы", price: "6 900₽" },
    { slug: "ctf-practice", title: "CTF: практика киберзащиты", level: "9–11 классы", price: "7 900₽" },
  ];

  return (
    <section id="courses" className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Наши курсы</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((c, i) => (
          <div key={i} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2">{c.title}</h3>
            <p className="text-sm text-gray-600">{c.level}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-medium">Цена в месяц</span>
              <span className="text-lg font-bold">{c.price}</span>
            </div>
            <Link
              href={`/courses/${c.slug}`}
              className="block mt-4 text-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Подробнее
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
