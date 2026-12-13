import { useEffect, useState } from 'react'
import { SparkleIcon } from '../assets/icons'
import fotoRahma from '../assets/images/foto-rahma.png'

const ROLES = [
  'Mahasiswa Sistem Informasi • SI (A)',
  'Web Design & UI/UX Enthusiast',
  'Frontend & Flask Web Developer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero-grid">
      <div>
        <div className="hero-eyebrow">
          <span className="eyebrow-dot" />
          <span>Desain Web • 2026</span>
        </div>

        <h1 className="hero-title">
          Merancang Web yang{' '}
          <span className="hero-accent">Cantik, Rapi, &amp; Berkarakter.</span>
        </h1>

        <div className="role-rotator">
          <SparkleIcon style={{ width: 16, height: 16, stroke: 'currentColor' }} />
          <span>{ROLES[roleIndex]}</span>
          <span className="role-cursor" />
        </div>

        <p className="hero-desc">
          Halo! Saya <strong>Rahmaika Tsani Al Yusra</strong>. Saya memadukan estetika warna yang
          lembut dengan tata letak modern yang responsif, rapi, dan nyaman digunakan di berbagai
          perangkat.
        </p>

        <div className="hero-btns">
          <a className="btn-cookie btn-mahogany" href="#projects">
            Lihat Proyek
          </a>
          <a className="btn-cookie btn-soft-pink" href="#footer-contact">
            Hubungi Saya
          </a>
        </div>

        <div className="hero-metrics-clean">
          <div className="metric-item">
            <strong>4+ Proyek</strong>
            <span>Web Kampus, Toko &amp; App</span>
          </div>
          <div className="metric-item">
            <strong>Desain Web</strong>
            <span>Harmoni Pink, Mahogany &amp; Sage</span>
          </div>
          <div className="metric-item">
            <strong>Responsif</strong>
            <span>Desktop, Tablet &amp; Mobile</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="photo-aura" />
        <img
          className="photo-cutout"
          src={fotoRahma}
          alt="Rahmaika Tsani Al Yusra"
        />
      </div>
    </section>
  )
}