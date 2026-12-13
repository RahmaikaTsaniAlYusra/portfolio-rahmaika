import Reveal from '../components/Reveal'
import { CodeIcon, LayersIcon, ShieldCheckIcon } from '../assets/icons'

const GROUPS = [
  {
    title: 'Desain Web & Frontend',
    icon: CodeIcon,
    bars: [
      { name: 'HTML5, CSS3 & Responsive Grid', pct: '92%' },
      { name: 'JavaScript & React Vite', pct: '84%' },
    ],
    chips: ['Flexbox & Grid', 'CSS Variables', 'Fetch API', 'Live Search'],
  },
  {
    title: 'Backend & Basis Data',
    icon: ShieldCheckIcon,
    bars: [
      { name: 'Python & Flask', pct: '88%' },
      { name: 'SQLAlchemy ORM & SQLite', pct: '85%' },
    ],
    chips: ['OOP / Class', 'Jinja2', 'Auth & RBAC'],
  },
  {
    title: 'Tools & Publikasi',
    icon: LayersIcon,
    bars: [
      { name: 'VS Code, Git & GitHub', pct: '88%' },
      { name: 'PythonAnywhere & Cloud', pct: '86%' },
    ],
    chips: ['Virtualenv', 'SVG Iconography', 'UI Color Theory'],
  },
]

export default function Skills() {
  return (
    <Reveal id="skills">
      <div className="sec-head">
        <div>
          <span className="sec-eyebrow">Kemampuan Teknis</span>
          <h2 className="sec-title">Keahlian &amp; Teknologi</h2>
        </div>
      </div>

      <div className="skills-3col">
        {GROUPS.map(({ title, icon: Icon, bars, chips }) => (
          <div className="skill-box" key={title}>
            <h3>
              <Icon />
              {title}
            </h3>

            {bars.map((b) => (
              <div className="bar-item" key={b.name}>
                <div className="bar-label">
                  <span>{b.name}</span>
                  <span>{b.pct}</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: b.pct }} />
                </div>
              </div>
            ))}

            <div className="skill-chip-list">
              {chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}