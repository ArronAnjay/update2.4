import "./Anggota.css"

export default function MemberCard({ member }) {
  return (
    <div className="base1 rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        {/* Avatar and Info */}
        <div className="flex items-center gap-4 mb-4">
          <img
            src={member.image || "/placeholder.svg"}
            alt={member.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="t4 font-bold text-base">{member.name}</h3>
            <p className="text-blue-500 text-xs font-semibold tracking-wide">{member.role}</p>
          </div>
        </div>

        {/* Description */}
        <p className="t4 text-sm leading-relaxed">{member.description}</p>
      </div>
    </div>
  )
}
