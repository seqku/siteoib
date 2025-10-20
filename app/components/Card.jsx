export default function Card({ title, text, fiction }) {
  return (
    <button className="border rounded-lg p-4 shadow-sm bg-white">
      <div className="bg-gray-200 h-24 w-full rounded mb-4"></div>
      <h3 className="font-semibold text-lg mb-1">{title}</h3>
      <p className="text-gray-600 text-sm mb-3">{text}</p>
      <p className="text-gray-600 text-sm mb-3">{fiction}</p>
    </button>
  );
}
