import "./Anggota.css"

export default function AnggotaKelasHeader() {
  return (
    <div className="block text-center mb-8">
      <h1 className="t1 text-4xl md:text-5xl font-bold mb-4">Anggota Kelas</h1>
      <div className="flex justify-center mb-6">
        <div className="w-24 h-1 bg-blue-500 rounded"></div>
      </div>
      <p className="t2 text-base md:text-lg  max-w-2xl mx-auto leading-relaxed">
        description
      </p>
    </div>
  )
}
