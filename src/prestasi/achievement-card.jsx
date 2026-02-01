"use client"
import "./prestasi.css"

export default function AchievementCard({ achievement }) {
  return (
    <div className="kotak1 bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-border">
      {/* Image Container */}
      <div className="w-full h-48 md:h-64 overflow-hidden bg-muted">
        <img
          src={achievement.image || "/placeholder.svg"}
          alt={achievement.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content Container */}
      <div className="p-5 md:p-6 flex flex-col h-full">
        <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 line-clamp-2">{achievement.title}</h3>

        <p className="text-sm md:text-base text-muted-foreground mb-4 flex-grow line-clamp-3">
          {achievement.description}
        </p>

        
      </div>
    </div>
  )
}
