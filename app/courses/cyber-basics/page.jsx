
export default function CyberBasicsPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12 text-gray-900">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold mb-4">Основы кибербезопасности</h1>
        <p className="text-gray-700 mb-6">Курс познакомит учащихся с базовыми принципами защиты информации. Участники узнают, как устроена интернет-безопасность, что такое вирусы, фишинг, и как защитить свои данные.</p>
        <h2 className="text-xl font-semibold mb-3">Программа курса:</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>История и принципы ИБ</li><li>Пароли и шифрование</li><li>Антивирусные программы</li><li>Социальная инженерия</li><li>Практика безопасного поведения в сети</li>
        </ul>
        <div className="mt-8 p-4 bg-indigo-50 rounded-lg text-center">
          <p className="text-lg font-medium">Длительность курса: 4 месяца</p>
          <p className="text-gray-600">Стоимость: от 5 900₽ / месяц</p>
        </div>
      </div>
    </div>
  );
}
