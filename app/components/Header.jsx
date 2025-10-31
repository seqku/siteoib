"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-xl font-bold">
              Школа <span className="text-indigo-600">ИнфоБез</span>
            </Link>
            <div className="hidden sm:flex sm:space-x-3 text-sm text-gray-600">
              <span>Якутск</span>
              <span className="px-2">•</span>
              <a href="tel:+79142700290" className="hover:underline">
                +7 (914) 270-02-90
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="text-sm px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Войти
            </Link>
            <a
              href="#enroll"
              className="text-sm px-4 py-2 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
            >
              Оставить заявку
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
