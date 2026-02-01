import AchievementSection from "./achievement-section.jsx"
import { achievements } from "./prestasi-data.jsx"

export default function PrestationPage() {
  return (
    <main className="min-h-screen bg-background" id="prestasi">
      <AchievementSection achievements={achievements} />
    </main>
  )
}
