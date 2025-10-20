export default function Header() {
  return (
    <header className="w-full top-0 z-50 sticky backdrop-blur bg-background/90 py-3 md:py-4">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">

        <nav className="hidden md:flex space-x-6 text-sm font-medium text-center items-center">
          <div className="text-xl font-bold">Information Security</div>
          <a href="#">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon h-4 w-4"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>
          </a>
          <a href="#">Якутск</a>
          <a href="#">+7999999999</a>
        </nav>

        <div className="flex space-x-2">
          <button className="px-4 py-1 border rounded-xl">Войти</button>
          <button className="px-4 py-1 bg-black text-white rounded-xl ">Оставить заявку</button>
        </div>
      </div>
    </header>
  );
}
