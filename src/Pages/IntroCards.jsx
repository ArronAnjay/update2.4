export default function IntroCards() {
  const cards = [
 
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {cards.map((card, index) => (
        <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <p className="text-gray-700 text-sm leading-relaxed">{card.text}</p>
        </div>
      ))}
    </div>
  )
}
