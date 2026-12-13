import Reveal from '../components/Reveal'

export default function About() {
  return (
    <Reveal id="about">
      <div className="sec-head">
        <span className="sec-eyebrow">Kenal Lebih Dekat</span>
        <h2 className="sec-title">Tentang &amp; Biodata</h2>
      </div>

      <div className="about-bento">
        <div className="about-story">
          <p>
            Sebagai mahasiswa Program Studi <strong>Sistem Informasi</strong>, saya memiliki minat
            besar pada <strong>Desain Web</strong>, perancangan antarmuka (UI/UX), serta
            pembangunan aplikasi web yang rapi dan mudah digunakan.
          </p>
          <p>
            Melalui berbagai proyek perkuliahan—mulai dari web katalog penjualan tas, website profil
            kampus, manajemen tugas, hingga portal agenda berbasis cloud—serta eksplorasi metode{' '}
            <strong>ATM (Amati, Tiru, Modifikasi)</strong>, saya terbiasa menyusun tata letak yang
            bersih dengan perpaduan warna yang selaras.
          </p>
          <div className="quote-editorial">
            “Desain web yang baik tidak perlu terlalu ramai—cukup rapi, selaras, dan membuat
            penggunanya nyaman sejak pandangan pertama.”
          </div>
        </div>

        <div className="biodata-surface">
          <h3 className="biodata-title">Biodata Mahasiswa</h3>
          <ul className="bio-list">
            <li>
              <span>Nama Lengkap</span>
              <strong>Rahmaika Tsani Al Yusra</strong>
            </li>
            <li>
              <span>NIM</span>
              <strong>2025102018</strong>
            </li>
            <li>
              <span>Kelas / Prodi</span>
              <strong>SI (A) — Sistem Informasi</strong>
            </li>
            <li>
              <span>Perguruan Tinggi</span>
              <strong>STMIK Methodist Binjai</strong>
            </li>
            <li>
              <span>Mata Kuliah</span>
              <strong>Desain Web</strong>
            </li>
            <li>
              <span>Minat Utama</span>
              <strong>UI/UX Design &amp; Frontend Web</strong>
            </li>
            <li>
              <span>Akun GitHub</span>
              <strong>RahmaikaTsaniAlYusra</strong>
            </li>
          </ul>
        </div>
      </div>
    </Reveal>
  )
}