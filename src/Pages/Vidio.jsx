"use client";
import { useEffect, useState } from 'react';
import './vidio.css';

export default function SplitScreen() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div className="k2 mobile-screen">
        <video 
          src="/vidio3.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="mobile-gif" 
        />
        <div className="mobile-content">
 <h2>X PPLG</h2>
          <p>Rumahnya para pengembang masa depan.
Kami adalah sekumpulan pelajar dengan semangat coding, kreativitas, dan kebersamaan.
</p>
          <p>- Di sini, setiap baris kode bercerita.
          Setiap tawa menjadi energi.
          Kami bukan hanya kelas,kami adalah keluarga.
          Selamat datang di cerita kami.</p>
          <p>di dunia yang penuh kode, kami menulis tak hanya baris program tapi masa depan, melalui layar kami merangkai impian dengan bahasa yang tak hanya dipahami mesin, tapi juga hati yang penuh harapan
di setiap harapan ada keberanian untuk menghadapi tantangan</p>
<p>Di X PPLG, kita belajar bahwa satu titik koma yang hilang bisa merusak segalanya. Begitu juga kita kehadiranmu adalah variabel penting dalam fungsi persahabatan ini.
Tak peduli seberapa rumit algoritma hidup, selama kita berada dalam satu local host yang sama, semua akan baik-baik saja</p>
        </div>
      </div>
    );
  }

  return (
    <div className="split-screen">
      <div className="left-section">
 <h1>X PPLG</h1>
          <p>Rumahnya para pengembang masa depan.
Kami adalah sekumpulan pelajar dengan semangat coding, kreativitas, dan kebersamaan.
</p>
          <p>- Di sini, setiap baris kode bercerita.
          Setiap tawa menjadi energi.
          Kami bukan hanya kelas,kami adalah keluarga.
          Selamat datang di cerita kami.</p>
          <p>di dunia yang penuh kode, kami menulis tak hanya baris program tapi masa depan, melalui layar kami merangkai impian dengan bahasa yang tak hanya dipahami mesin, tapi juga hati yang penuh harapan
di setiap harapan ada keberanian untuk menghadapi tantangan</p>
<p>Di X PPLG, kita belajar bahwa satu titik koma yang hilang bisa merusak segalanya. Begitu juga kita kehadiranmu adalah variabel penting dalam fungsi persahabatan ini.
Tak peduli seberapa rumit algoritma hidup, selama kita berada dalam satu local host yang sama, semua akan baik-baik saja</p>
      </div>
      <div className="k2 right-section">
        <video 
          src="/vidio3.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="background-gif" 
        />
      </div>
    </div>
  );
}
