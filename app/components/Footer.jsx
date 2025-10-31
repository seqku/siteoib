export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="font-bold text-white">Школа ИнфоБез</div>
          <div className="text-sm mt-2">© 2025 Школа Информационной Безопасности</div>
        </div>
        <div>
          <div className="font-semibold">Контакты</div>
          <div className="mt-2 text-sm">+7 (914) 270-02-90</div>
          <div className="text-sm mt-1">infobez@ykt.ru</div>
        </div>
        <div>
          <div className="font-semibold">Документы</div>
          <ul className="mt-2 text-sm space-y-1">
            <li><a className="underline" href="#">Публичная оферта</a></li>
            <li><a className="underline" href="#">Политика конфиденциальности</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
