"use client";
import { useState } from "react";

export default function TestPage() {
  const questions = [
    {
      question: "Что такое информационная безопасность?",
      options: [
        "Защита информации от несанкционированного доступа",
        "Создание вирусов",
        "Удаление данных",
        "Продажа данных"
      ],
      answer: 0,
    },
    {
      question: "Что следует сделать, если вы получили подозрительное письмо?",
      options: [
        "Открыть вложение",
        "Переслать друзьям",
        "Удалить и сообщить ИБ-отделу",
        "Проигнорировать"
      ],
      answer: 2,
    },
    {
      question: "Что такое надёжный пароль?",
      options: [
        "123456",
        "qwerty",
        "Случайная комбинация символов, букв и цифр",
        "Дата рождения"
      ],
      answer: 2,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (index) => {
    if (index === questions[current].answer) setScore(score + 1);
    const next = current + 1;
    if (next < questions.length) setCurrent(next);
    else setFinished(true);
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg">
        {!finished ? (
          <>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
              <div
                className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <h2 className="text-xl font-semibold mb-4">
              Вопрос {current + 1} из {questions.length}
            </h2>
            <p className="text-lg mb-6">{questions[current].question}</p>

            <div className="space-y-3">
              {questions[current].options.map((opt, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="w-full py-3 px-4 border border-gray-300 rounded-xl hover:bg-blue-50"
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Тест завершён!</h2>
            <p className="text-lg mb-2">
              Ваш результат: {score} из {questions.length}
            </p>
            <div className="mt-6">
              <button
                onClick={() => {
                  setCurrent(0);
                  setScore(0);
                  setFinished(false);
                }}
                className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600"
              >
                Пройти снова
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
