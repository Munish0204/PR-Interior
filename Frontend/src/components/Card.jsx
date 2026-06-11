function Card({ title, desc }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 duration-300">
      <h2 className="text-2xl font-bold mb-3">{title}</h2>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

export default Card;