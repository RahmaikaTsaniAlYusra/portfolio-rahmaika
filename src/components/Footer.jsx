export default function Footer({ children }) {
  return (
    <footer className="footer-full">
      <div className="footer-inner">
        {children}

        <div className="footer-bottom-row">
          <span>Rahmaika Tsani Al Yusra • NIM 2025102018</span>
          <span>Desain Web • Sistem Informasi • 2026</span>
        </div>
      </div>
    </footer>
  )
}