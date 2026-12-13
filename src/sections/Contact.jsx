import { GlobeIcon, MailIcon } from '../assets/icons'

export default function Contact() {
  return (
    <div className="footer-top-row" id="footer-contact">
      <div className="footer-brand">
        Kontak &amp; <span>Tautan</span>
      </div>

      <div className="contact-anchors">
        <a href="https://github.com/RahmaikaTsaniAlYusra" target="_blank" rel="noopener noreferrer">
          <GlobeIcon />
          github.com/RahmaikaTsaniAlYusra
        </a>
        <a
          href="https://pendataanagendamahasiswa.pythonanywhere.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GlobeIcon />
          pendataanagendamahasiswa.pythonanywhere.com
        </a>
        <a href="mailto:rahmaikaa637@gmail.com">
          <MailIcon />
          rahmaikaa637@gmail.com
        </a>
      </div>
    </div>
  )
}