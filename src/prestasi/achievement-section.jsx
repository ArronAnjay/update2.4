"use client"
import AchievementCard from "./achievement-card.jsx"
import "./prestasi-data.jsx"

export default function AchievementSection({ achievements }) {
  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Prestasi</h1>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-16 bg-blue-500"></div>
          </div>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            description
          </p>
        </div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </div>
    </section>
  )
}
