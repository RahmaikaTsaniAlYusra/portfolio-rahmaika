import Reveal from '../components/Reveal'
import { AwardIcon, GlobeIcon, ShieldCheckIcon } from '../assets/icons'

const ITEMS = [
  {
    icon: AwardIcon,
    title: 'Eksplorasi Desain Web (Metode ATM)',
    desc: 'Merancang ulang struktur tata letak satu halaman yang bersih dengan palet Pink, Mahogany, dan Sage Green.',
  },
  {
    icon: GlobeIcon,
    title: 'Publikasi Web Live Cloud',
    desc: 'Mengelola proyek web kemahasiswaan secara online di platform PythonAnywhere.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Pengembangan Antarmuka Responsif',
    desc: 'Menerapkan desain adaptif untuk layar desktop hingga smartphone dengan aksesibilitas yang rapi.',
  },
]

export default function Certifications() {
  return (
    <Reveal id="certifications">
      <div className="sec-head">
        <span className="sec-eyebrow">Sorotan</span>
        <h2 className="sec-title">Pencapaian &amp; Praktikum</h2>
      </div>

      <div className="cert-3col">
        {ITEMS.map(({ icon: Icon, title, desc }) => (
          <div className="cert-clean" key={title}>
            <Icon />
            <h4>{title}</h4>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}