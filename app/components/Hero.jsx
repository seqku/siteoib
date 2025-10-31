export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
            Курсы по информационной безопасности для школьников и студентов
          </h1>
          <p className="mt-4 text-gray-700 max-w-xl">
            Освой кибербезопасность: защита данных, этичный хакинг, криптография
            и защита систем. Для 7–11 классов и начинающих специалистов.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#courses"
              className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700"
            >
              Посмотреть курсы
            </a>
            <a
              href="#enroll"
              className="inline-block px-5 py-3 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50"
            >
              Записаться
            </a>
          </div>
        </div>
        <div className="rounded-lg overflow-hidden shadow-lg bg-white">
          <img alt="cybersecurity" src="/cyber-hero.jpg" className="w-full h-56 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold">Начни обучение сегодня</h3>
            <form id="enroll" className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                aria-label="Имя"
                className="px-3 py-2 border rounded-md"
                placeholder="Имя"
              />
              <input
                aria-label="Телефон"
                className="px-3 py-2 border rounded-md"
                placeholder="Телефон"
              />
              <button
                type="submit"
                className="sm:col-span-2 px-4 py-2 bg-indigo-600 text-white rounded-md"
              >
                Отправить
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
