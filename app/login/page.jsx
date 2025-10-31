export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-center">Вход в систему</h2>
        <form className="space-y-3">
          <input type="email" placeholder="Email" className="w-full px-3 py-2 border rounded-md" />
          <input type="password" placeholder="Пароль" className="w-full px-3 py-2 border rounded-md" />
          <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
            Войти
          </button>
        </form>
        <p className="text-sm text-center text-gray-500 mt-3">
          Нет аккаунта? <a href="/#enroll" className="text-indigo-600 hover:underline">Записаться</a>
        </p>
      </div>
    </div>
  );
}
