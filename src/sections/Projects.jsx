import Reveal from '../components/Reveal'
import { ArrowUpRightIcon, CodeIcon, GlobeIcon, LayersIcon, ShieldCheckIcon } from '../assets/icons'

const PROJECTS = [
  {
    icon: GlobeIcon,
    tint: 'sage',
    tag: 'Live Web • PythonAnywhere',
    title: 'Sistem Pendataan Agenda Kemahasiswaan',
    desc: 'Portal web privat jadwal kegiatan kampus dengan sistem login aman, Live Search, status otomatis Hari H, serta kalender libur nasional.',
    stack: ['Python Flask', 'SQLAlchemy', 'SQLite', 'Jinja2'],
    links: [
      {
        label: 'Buka Web Live',
        href: 'https://pendataanagendamahasiswa.pythonanywhere.com/',
      },
    ],
  },
  {
    icon: LayersIcon,
    tint: 'pink',
    tag: 'E-Commerce • Tugas Desain Web',
    title: 'Kanvas-Ku Web (Platform Jualan Totebag)',
    desc: 'Website katalog dan penjualan tas totebag dengan tampilan produk yang estetik, detail varian, serta tata letak responsif.',
    stack: ['PHP', 'HTML5', 'CSS3', 'Responsive UI'],
    links: [
      {
        label: 'Lihat di GitHub',
        href: 'https://github.com/RahmaikaTsaniAlYusra/kanvas-ku-web',
      },
    ],
  },
  {
    icon: CodeIcon,
    tint: 'sage',
    tag: 'Web Profil Kampus',
    title: 'Web Kampus STMIK Methodist Binjai',
    desc: 'Website informasi akademik dan profil STMIK Methodist Binjai yang menyajikan navigasi rapi, program studi, berita kegiatan, UKM, dan info PMB.',
    stack: ['HTML5', 'CSS3', 'Web Design', 'Multi-Page'],
    links: [
      {
        label: 'Buka Web Live',
        href: 'https://rahmaikatsanialyusra.github.io/webkampus-methobi/',
      },
      {
        label: 'Lihat di GitHub',
        href: 'https://github.com/RahmaikaTsaniAlYusra/webkampus-methobi',
      },
    ],
  },
  {
    icon: ShieldCheckIcon,
    tint: 'pink',
    tag: 'Productivity App',
    title: 'OS Task Manager',
    desc: 'Aplikasi manajemen tugas dan pemantauan aktivitas berbasis konsep Sistem Operasi, tersedia dalam versi JavaScript dan PHP + MySQL.',
    stack: ['JavaScript', 'PHP', 'MySQL', 'Clean UI'],
    links: [
      {
        label: 'GitHub (Versi JS)',
        href: 'https://github.com/RahmaikaTsaniAlYusra/os-task-manager',
      },
      {
        label: 'GitHub (Versi PHP)',
        href: 'https://github.com/RahmaikaTsaniAlYusra/os-task-manager-php',
      },
    ],
  },
]

export default function Projects() {
  return (
    <Reveal id="projects">
      <div className="sec-head">
        <span className="sec-eyebrow">Karya Pilihan</span>
        <h2 className="sec-title">Proyek yang Pernah Dibuat</h2>
      </div>

      <div className="proj-subgrid">
        {PROJECTS.map(({ icon: Icon, tint, tag, title, desc, stack, links }) => (
          <div className="proj-card-item" key={title}>
            <div className="proj-card-top">
              <div className={`icon-pill ${tint}`}>
                <Icon />
              </div>
              <span className={`proj-mini-tag ${tint}`}>{tag}</span>
            </div>

            <h3>{title}</h3>
            <p>{desc}</p>

            <div className="tech-row">
              {stack.map((s, idx) => (
                <span className={`tech-chip${idx % 2 === 1 ? ' sage' : ''}`} key={s}>
                  {s}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
              {links.map((link) => (
                <a
                  key={link.href}
                  className="proj-link-clean"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <ArrowUpRightIcon style={{ width: 15, height: 15, stroke: 'currentColor' }} />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}