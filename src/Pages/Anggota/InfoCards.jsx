export default function InfoCards() {
  const cards = [
 
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div key={card.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p className="text-gray-700 text-sm leading-relaxed">{card.description}</p>
        </div>
      ))}
    </div>
  )
}
