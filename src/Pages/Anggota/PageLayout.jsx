import "./Anggota.css"
import "./index.css"

export default function PageLayout({ children }) {
  return (
    <>
    <div id="Anggota" className="">
      <div id="Anggota" className=" base3 anggota"></div>
      <main className="base3">
        <div className="base3 w-full max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">{children}</div>
      </main>
      </div>
    </>
  )
}
