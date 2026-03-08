import { useState, useEffect } from 'react'
import './App.css'

const WHATSAPP_NUMBER = '6282336935445'
const WHATSAPP_MESSAGE = 'Halo Sekedar Calo, saya ingin pesan tiket bus. Mohon info jadwal dan harga terbaru.'

function getWhatsappUrl(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

// ── SVG Icon Components ──

const IconLogo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0c1e3a"/>
        <stop offset="100%" stopColor="#1a3f6f"/>
      </linearGradient>
      <linearGradient id="logoSc" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06b6d4"/>
        <stop offset="100%" stopColor="#22d3ee"/>
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#logoBg)"/>
    <path d="M 48 14 C 38 6, 16 8, 12 22 C 8 36, 16 52, 32 54 C 42 55, 50 50, 50 44 C 50 38, 40 36, 32 34 C 24 32, 16 28, 18 22 C 20 16, 28 14, 36 16"
          fill="none" stroke="url(#logoSc)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const IconBus = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="14" rx="3" />
    <path d="M3 10h18" />
    <circle cx="7.5" cy="19" r="1.5" />
    <circle cx="16.5" cy="19" r="1.5" />
    <path d="M5.5 17h-1a1 1 0 0 1-1-1v-2h17v2a1 1 0 0 1-1 1h-1" />
    <path d="M9 17h6" />
  </svg>
)

const IconRoute = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="18" r="3" />
    <path d="M9 6h6a3 3 0 0 1 3 3v3" />
    <path d="M15 18H9a3 3 0 0 1-3-3v-3" />
  </svg>
)

const IconShield = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

const IconSnowflake = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="2" x2="12" y2="22" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <polyline points="20 16 12 12 20 8" />
    <polyline points="4 16 12 12 4 8" />
    <polyline points="16 4 12 12 8 4" />
    <polyline points="16 20 12 12 8 20" />
  </svg>
)

const IconClock = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const IconWallet = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="20" height="14" rx="2" />
    <path d="M2 10h20" />
    <circle cx="16" cy="15" r="1" />
  </svg>
)

const IconMapPin = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const IconBuilding = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="1" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
  </svg>
)

const IconPhone = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const IconMap = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" />
    <line x1="16" y1="6" x2="16" y2="22" />
  </svg>
)

const IconCheck = ({ size = 20, color = 'var(--accent)' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" fill="rgba(6, 182, 212, 0.12)" stroke="none" />
    <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2.5" />
  </svg>
)

const IconWhatsApp = ({ size = 24, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const IconInstagram = ({ size = 18, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1.5" fill={color} stroke="none" />
  </svg>
)

const IconFacebook = ({ size = 18, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const IconTikTok = ({ size = 18, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13a8.28 8.28 0 005.58 2.17V11.7a4.83 4.83 0 01-3.77-1.24V6.69h3.77z" />
  </svg>
)

const IconArrowRight = ({ size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

const IconMenu = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

const IconClose = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const IconStar = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

// ── Custom Hook: Scroll Reveal ──

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

// ── Main App ──

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [bookJalur, setBookJalur] = useState('')
  const [bookName, setBookName] = useState('')
  const [bookDate, setBookDate] = useState('')
  const [bookSeats, setBookSeats] = useState('1')

  function handleBooking(e) {
    e.preventDefault()
    const jalurNames = {
      rajeg: 'RAJEG (Wonosobo → Rajeg)',
      bubulak: 'BUBULAK (Wonosobo → Bubulak)',
      balaraja: 'BALARAJA (Bobotsari → Balaraja)'
    }
    const msg = `Halo Sekedar Calo, saya ingin pesan tiket bus.\n\nNama: ${bookName}\nJalur: ${jalurNames[bookJalur] || bookJalur}\nTanggal: ${bookDate}\nJumlah: ${bookSeats} kursi\n\nMohon info ketersediaan dan harga. Terima kasih!`
    window.open(getWhatsappUrl(msg), '_blank')
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useScrollReveal()

  return (
    <>
      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="nav-logo">
            <span className="logo-icon"><IconLogo size={36} /></span>
            <h1>SEKEDAR <span>CALO</span></h1>
          </a>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#bus" onClick={() => setMenuOpen(false)}>Bus Partner</a>
            <a href="#rute" onClick={() => setMenuOpen(false)}>Rute</a>
            <a href="#keunggulan" onClick={() => setMenuOpen(false)}>Keunggulan</a>
            <a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a>
            <a href="#lokasi" onClick={() => setMenuOpen(false)}>Lokasi</a>
            <a href="#pesan" className="nav-cta" onClick={() => setMenuOpen(false)}>
              Pesan Tiket
            </a>
          </div>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <IconClose color="var(--white)" /> : <IconMenu color="var(--white)" />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">
              <IconBus size={16} color="var(--accent-light)" /> Agen Resmi Bus Antar Kota
            </span>
            <h1>
              <span>Sekedar Calo</span><br />
              Agen Bus Terpercaya<br />
              di Purbalingga
            </h1>
            <p>
              Agen resmi 5 operator bus ternama: M-Dewantara Ayu, DAMRI, Pelita Baru Prima,
              Sugeng Rahayu Group, dan Handoyo. Melayani dari Terminal Purbalingga,
              Kios No. 21 & 22.
            </p>
            <div className="hero-buttons">
              <a href={getWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <IconWhatsApp size={18} /> Pesan via WhatsApp
              </a>
              <a href="#bus" className="btn-secondary">
                <IconBus size={18} /> Lihat Bus Partner
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <h3><IconBus size={22} color="var(--accent)" /> Bus Partner Kami</h3>
              <div className="route-card">
                <div className="route-label">Agen Resmi</div>
                <div className="route-name">M-Dewantara Ayu</div>
                <div className="route-detail">3 Jalur aktif</div>
              </div>
              <div className="route-card">
                <div className="route-label">Agen Resmi</div>
                <div className="route-name">DAMRI</div>
                <div className="route-detail">Segera hadir</div>
              </div>
              <div className="route-card">
                <div className="route-label">Agen Resmi</div>
                <div className="route-name">PBP, Sugeng Rahayu, Handoyo</div>
                <div className="route-detail">Segera hadir</div>
              </div>
              <div className="route-card">
                <div className="route-label">Kantor</div>
                <div className="route-name"><IconMapPin size={16} color="var(--accent)" /> Terminal Purbalingga</div>
                <div className="route-detail">Kios No. 21 & 22</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUS PARTNER */}
      <section className="section section-dark" id="bus">
        <div className="section-header reveal">
          <span className="label"><IconBus size={16} color="var(--accent-dark)" /> Bus Partner</span>
          <h2>Operator Bus yang Kami Ageni</h2>
          <p>Agen resmi dari 5 operator bus ternama di wilayah Ngapak Raya</p>
        </div>

        <div className="bus-grid stagger-children">
          {/* Dewantara Ayu - Featured */}
          <div className="bus-card bus-featured reveal">
            <div className="bus-card-header">
              <div className="bus-icon-wrap">
                <IconBus size={28} color="var(--accent)" />
              </div>
              <div>
                <h3>M-Dewantara Ayu</h3>
                <span className="bus-badge active">3 Jalur Aktif</span>
              </div>
            </div>
            <p className="bus-desc">Melayani rute dari Wonosobo dan Bobotsari menuju area Jabodetabek dengan 3 jalur berbeda.</p>
            <a href="#rute" className="bus-detail-link">
              <IconRoute size={16} /> Lihat Detail Rute <IconArrowRight size={14} />
            </a>
          </div>

          {/* DAMRI */}
          <div className="bus-card reveal">
            <div className="bus-card-header">
              <div className="bus-icon-wrap">
                <IconBus size={28} color="var(--accent)" />
              </div>
              <div>
                <h3>DAMRI</h3>
                <span className="bus-badge coming">Segera Hadir</span>
              </div>
            </div>
            <p className="bus-desc">Info rute dan jadwal akan segera tersedia. Hubungi kami via WhatsApp untuk informasi terbaru.</p>
            <a href={getWhatsappUrl('Halo, saya ingin tanya info bus DAMRI. Mohon info jadwal dan rute.')} target="_blank" rel="noopener noreferrer" className="bus-detail-link">
              <IconWhatsApp size={16} color="var(--success)" /> Tanya via WhatsApp <IconArrowRight size={14} />
            </a>
          </div>

          {/* PBP */}
          <div className="bus-card reveal">
            <div className="bus-card-header">
              <div className="bus-icon-wrap">
                <IconBus size={28} color="var(--accent)" />
              </div>
              <div>
                <h3>Pelita Baru Prima</h3>
                <span className="bus-badge coming">Segera Hadir</span>
              </div>
            </div>
            <p className="bus-desc">Info rute dan jadwal akan segera tersedia. Hubungi kami via WhatsApp untuk informasi terbaru.</p>
            <a href={getWhatsappUrl('Halo, saya ingin tanya info bus Pelita Baru Prima (PBP). Mohon info jadwal dan rute.')} target="_blank" rel="noopener noreferrer" className="bus-detail-link">
              <IconWhatsApp size={16} color="var(--success)" /> Tanya via WhatsApp <IconArrowRight size={14} />
            </a>
          </div>

          {/* Sugeng Rahayu */}
          <div className="bus-card reveal">
            <div className="bus-card-header">
              <div className="bus-icon-wrap">
                <IconBus size={28} color="var(--accent)" />
              </div>
              <div>
                <h3>Sugeng Rahayu Group</h3>
                <span className="bus-badge coming">Segera Hadir</span>
              </div>
            </div>
            <p className="bus-desc">Info rute dan jadwal akan segera tersedia. Hubungi kami via WhatsApp untuk informasi terbaru.</p>
            <a href={getWhatsappUrl('Halo, saya ingin tanya info bus Sugeng Rahayu. Mohon info jadwal dan rute.')} target="_blank" rel="noopener noreferrer" className="bus-detail-link">
              <IconWhatsApp size={16} color="var(--success)" /> Tanya via WhatsApp <IconArrowRight size={14} />
            </a>
          </div>

          {/* Handoyo */}
          <div className="bus-card reveal">
            <div className="bus-card-header">
              <div className="bus-icon-wrap">
                <IconBus size={28} color="var(--accent)" />
              </div>
              <div>
                <h3>Handoyo</h3>
                <span className="bus-badge coming">Segera Hadir</span>
              </div>
            </div>
            <p className="bus-desc">Info rute dan jadwal akan segera tersedia. Hubungi kami via WhatsApp untuk informasi terbaru.</p>
            <a href={getWhatsappUrl('Halo, saya ingin tanya info bus Handoyo. Mohon info jadwal dan rute.')} target="_blank" rel="noopener noreferrer" className="bus-detail-link">
              <IconWhatsApp size={16} color="var(--success)" /> Tanya via WhatsApp <IconArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* RUTE DETAIL - DEWANTARA AYU */}
      <section className="section" id="rute">
        <div className="section-header reveal">
          <span className="label"><IconRoute size={16} color="var(--accent-dark)" /> Detail Rute</span>
          <h2>Rute M-Dewantara Ayu</h2>
          <p>3 jalur aktif dari Wonosobo dan Bobotsari menuju area Jabodetabek</p>
        </div>

        <div className="routes-detail-grid stagger-children">
          {/* Jalur 1 - RAJEG */}
          <div className="route-detail-card reveal">
            <div className="route-detail-header">
              <div className="jalur-badge">Jalur 1</div>
              <h3>RAJEG</h3>
              <span className="start-badge">Start: Wonosobo</span>
            </div>

            <div className="route-info-bar">
              <div className="info-chip">
                <IconClock size={14} /> Sore - Malam
              </div>
              <div className="info-chip price">
                <IconWallet size={14} /> Rp 150.000 - 200.000
              </div>
            </div>

            <div className="route-section">
              <div className="route-section-header">
                <span className="route-section-dot turun"></span>
                <h4>Titik Turun Penumpang</h4>
              </div>
              <div className="timeline">
                {['LP. Cikarang', 'Jt. Bening', 'C. Putih', 'Jbtn. 3', 'Season City', 'Grogol', 'Cengkareng', 'X. Deres', 'Poris', 'Cikokol', 'Galeong', 'Kota Bumi', 'Jln. Baru', 'Cilongok', 'Ps. Kemis', 'Rajeg'].map((stop, i, arr) => (
                  <div key={i} className={`timeline-item turun ${i === arr.length - 1 ? 'last' : ''}`}>
                    <div className="timeline-node"></div>
                    <span className="timeline-label"><span className="timeline-num">{i + 1}</span>{stop}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="route-section">
              <div className="route-section-header">
                <span className="route-section-dot jemput"></span>
                <h4>Titik Penjemputan / Agen</h4>
              </div>
              <div className="timeline jemput">
                {['Wonosobo', 'Sawangan', 'Sigaluh', 'Banjarnegara', 'Proyek/Mrican', 'Mandiraja', 'Gandul Ekor', 'Klampok', 'Bukateja', 'Purbalingga', 'Jompo', 'Sokaraja', 'Purwokerto', 'Notog', 'Karang Lewas', 'Cilongok', 'Ajibarang', 'Bumiayu'].map((stop, i, arr) => (
                  <div key={i} className={`timeline-item jemput ${i === arr.length - 1 ? 'last' : ''}`}>
                    <div className="timeline-node"></div>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(stop + ', Jawa Tengah')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-label timeline-link"
                    >
                      <span className="timeline-num">{i + 1}</span>{stop} <IconMapPin size={12} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <a href={getWhatsappUrl('Halo, saya ingin pesan tiket Dewantara Ayu jalur RAJEG (Wonosobo). Mohon info jadwal dan harga.')} target="_blank" rel="noopener noreferrer" className="book-btn">
              <IconWhatsApp size={16} /> Pesan Tiket Jalur Rajeg
            </a>
          </div>

          {/* Jalur 2 - BUBULAK */}
          <div className="route-detail-card reveal">
            <div className="route-detail-header">
              <div className="jalur-badge">Jalur 2</div>
              <h3>BUBULAK</h3>
              <span className="start-badge">Start: Wonosobo</span>
            </div>

            <div className="route-info-bar">
              <div className="info-chip">
                <IconClock size={14} /> Sore - Malam
              </div>
              <div className="info-chip price">
                <IconWallet size={14} /> Rp 150.000 - 200.000
              </div>
            </div>

            <div className="route-section">
              <div className="route-section-header">
                <span className="route-section-dot turun"></span>
                <h4>Titik Turun Penumpang</h4>
              </div>
              <div className="timeline">
                {['Klari', 'Bekasi', 'Jt. Warna', 'Jt. Asih', 'P. Gebang', 'Ps. Rebo', 'Cisalak', 'Sp. Depok', 'Jt. Jajar', 'Cibinong', 'Pomad', 'Wrg. Jambu', 'Bubulak'].map((stop, i, arr) => (
                  <div key={i} className={`timeline-item turun ${i === arr.length - 1 ? 'last' : ''}`}>
                    <div className="timeline-node"></div>
                    <span className="timeline-label"><span className="timeline-num">{i + 1}</span>{stop}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="route-section">
              <div className="route-section-header">
                <span className="route-section-dot jemput"></span>
                <h4>Titik Penjemputan / Agen</h4>
              </div>
              <div className="timeline jemput">
                {['Wonosobo', 'Sawangan', 'Sigaluh', 'Banjarnegara', 'Proyek/Mrican', 'Mandiraja', 'Gandul Ekor', 'Klampok', 'Bukateja', 'Purbalingga', 'Jompo', 'Sokaraja', 'Purwokerto', 'Notog', 'Karang Lewas', 'Cilongok', 'Ajibarang', 'Bumiayu'].map((stop, i, arr) => (
                  <div key={i} className={`timeline-item jemput ${i === arr.length - 1 ? 'last' : ''}`}>
                    <div className="timeline-node"></div>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(stop + ', Jawa Tengah')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-label timeline-link"
                    >
                      <span className="timeline-num">{i + 1}</span>{stop} <IconMapPin size={12} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <a href={getWhatsappUrl('Halo, saya ingin pesan tiket Dewantara Ayu jalur BUBULAK (Wonosobo). Mohon info jadwal dan harga.')} target="_blank" rel="noopener noreferrer" className="book-btn">
              <IconWhatsApp size={16} /> Pesan Tiket Jalur Bubulak
            </a>
          </div>

          {/* Jalur 3 - BALARAJA */}
          <div className="route-detail-card reveal">
            <div className="route-detail-header">
              <div className="jalur-badge">Jalur 3</div>
              <h3>BALARAJA</h3>
              <span className="start-badge">Start: Bobotsari</span>
            </div>

            <div className="route-info-bar">
              <div className="info-chip">
                <IconClock size={14} /> Sore - Malam
              </div>
              <div className="info-chip price">
                <IconWallet size={14} /> Rp 140.000 - 190.000
              </div>
            </div>

            <div className="route-section">
              <div className="route-section-header">
                <span className="route-section-dot turun"></span>
                <h4>Titik Turun Penumpang</h4>
              </div>
              <div className="timeline">
                {['Jt. Warna', 'Jt. Asih', 'Kp. Rambutan', 'Ps. Rebo', 'Cilandak', 'Lb. Bulus', 'Exit Tol Petukangan (Ciledug)', 'Cilenggang', 'Alam Sutra', 'BSD', 'Serpong', 'Bitung', 'Cikupa', 'Tiga Raksa', 'Balaraja'].map((stop, i, arr) => (
                  <div key={i} className={`timeline-item turun ${i === arr.length - 1 ? 'last' : ''}`}>
                    <div className="timeline-node"></div>
                    <span className="timeline-label"><span className="timeline-num">{i + 1}</span>{stop}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="route-section">
              <div className="route-section-header">
                <span className="route-section-dot jemput"></span>
                <h4>Titik Penjemputan / Agen</h4>
              </div>
              <div className="timeline jemput">
                {['Bobotsari', 'Jl. Walik', 'Penaruban', 'Purbalingga', 'Jompo', 'Sokaraja', 'Purwokerto', 'Notog', 'Karang Lewas', 'Cilongok', 'Ajibarang', 'Bumiayu'].map((stop, i, arr) => (
                  <div key={i} className={`timeline-item jemput ${i === arr.length - 1 ? 'last' : ''}`}>
                    <div className="timeline-node"></div>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(stop + ', Jawa Tengah')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-label timeline-link"
                    >
                      <span className="timeline-num">{i + 1}</span>{stop} <IconMapPin size={12} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <a href={getWhatsappUrl('Halo, saya ingin pesan tiket Dewantara Ayu jalur BALARAJA (Bobotsari). Mohon info jadwal dan harga.')} target="_blank" rel="noopener noreferrer" className="book-btn">
              <IconWhatsApp size={16} /> Pesan Tiket Jalur Balaraja
            </a>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="section section-dark" id="keunggulan">
        <div className="section-header reveal">
          <span className="label"><IconStar size={16} color="var(--accent-dark)" /> Keunggulan Kami</span>
          <h2>Kenapa Pilih Sekedar Calo?</h2>
          <p>Kami berkomitmen memberikan layanan transportasi terbaik untuk Anda</p>
        </div>

        <div className="features-grid stagger-children">
          <div className="feature-card reveal">
            <div className="feature-icon">
              <IconShield size={32} color="var(--accent)" />
            </div>
            <h4>Aman & Terpercaya</h4>
            <p>Agen resmi dari 5 operator bus ternama dengan supir berpengalaman</p>
          </div>
          <div className="feature-card reveal">
            <div className="feature-icon">
              <IconSnowflake size={32} color="var(--accent)" />
            </div>
            <h4>AC & Nyaman</h4>
            <p>Bus ber-AC dengan reclining seat untuk kenyamanan perjalanan</p>
          </div>
          <div className="feature-card reveal">
            <div className="feature-icon">
              <IconClock size={32} color="var(--accent)" />
            </div>
            <h4>Tepat Waktu</h4>
            <p>Jadwal keberangkatan teratur dan tepat waktu setiap hari</p>
          </div>
          <div className="feature-card reveal">
            <div className="feature-icon">
              <IconWallet size={32} color="var(--accent)" />
            </div>
            <h4>Harga Bersahabat</h4>
            <p>Tarif terjangkau dengan pelayanan berkualitas tinggi</p>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section className="section" id="tentang">
        <div className="about-container">
          <div className="about-visual reveal-left">
            <div className="big-icon">
              <IconBus size={64} color="var(--accent)" />
            </div>
            <h3>Sekedar Calo</h3>
            <p>Agen Resmi Bus Antar Kota</p>
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">5</div>
                <div className="stat-label">Bus Partner</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3+</div>
                <div className="stat-label">Rute Aktif</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">2</div>
                <div className="stat-label">Kios Agen</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Layanan Info</div>
              </div>
            </div>
          </div>

          <div className="about-text reveal-right">
            <h2>Tentang Sekedar Calo</h2>
            <p>
              Kami adalah agen resmi bus antar kota yang berlokasi di Terminal Purbalingga,
              melayani wilayah Ngapak Raya untuk perjalanan ke Jakarta dan sekitarnya.
              Dengan pengalaman dan dedikasi tinggi, kami siap mengantar Anda dengan
              aman dan nyaman.
            </p>
            <p>
              Beroperasi dari Kios No. 21 & 22 Terminal Purbalingga, kami merupakan
              agen resmi dari 5 operator bus ternama.
            </p>
            <ul className="about-list">
              <li><IconCheck /> Agen resmi M-Dewantara Ayu</li>
              <li><IconCheck /> Agen resmi DAMRI</li>
              <li><IconCheck /> Agen resmi Pelita Baru Prima (PBP)</li>
              <li><IconCheck /> Agen resmi Sugeng Rahayu Group</li>
              <li><IconCheck /> Agen resmi Handoyo</li>
            </ul>
          </div>
        </div>
      </section>

      {/* LOKASI */}
      <section className="section section-dark" id="lokasi">
        <div className="section-header reveal">
          <span className="label"><IconMapPin size={16} color="var(--accent-dark)" /> Lokasi Kantor</span>
          <h2>Temukan Kami di Terminal Purbalingga</h2>
          <p>Datang langsung ke kantor agen kami untuk informasi dan pemesanan tiket</p>
        </div>

        <div className="location-container">
          <div className="location-card reveal-scale">
            <div className="location-map">
              <iframe
                src="https://maps.google.com/maps?q=Terminal+Purbalingga,+Jawa+Tengah&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Terminal Purbalingga"
              ></iframe>
            </div>
            <div className="location-details">
              <h3>Informasi Kantor Agen</h3>
              <div className="location-info-grid">
                <div className="location-item">
                  <span className="loc-icon"><IconBuilding size={22} color="var(--accent)" /></span>
                  <div>
                    <h4>Alamat</h4>
                    <p>Terminal Purbalingga, Kios No. 21 & 22, Purbalingga, Jawa Tengah</p>
                  </div>
                </div>
                <div className="location-item">
                  <span className="loc-icon"><IconMap size={22} color="var(--accent)" /></span>
                  <div>
                    <h4>Wilayah Layanan</h4>
                    <p>Pusat Wilayah Ngapak Raya (Purbalingga, Banyumas, Wonosobo, Bobotsari)</p>
                  </div>
                </div>
                <div className="location-item">
                  <span className="loc-icon"><IconClock size={22} color="var(--accent)" /></span>
                  <div>
                    <h4>Jam Operasional</h4>
                    <p>Setiap Hari, Pagi - Malam</p>
                  </div>
                </div>
                <div className="location-item">
                  <span className="loc-icon"><IconPhone size={22} color="var(--accent)" /></span>
                  <div>
                    <h4>Kontak</h4>
                    <p>WhatsApp: Klik tombol hijau di bawah</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + BOOKING FORM */}
      <section className="cta-section" id="pesan">
        <div className="reveal">
          <h2>Siap Berangkat?</h2>
          <p>Isi form di bawah, langsung terhubung ke WhatsApp kami</p>

          <form className="booking-form" onSubmit={handleBooking}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bookName">Nama Penumpang</label>
                <input
                  id="bookName"
                  type="text"
                  placeholder="Nama lengkap"
                  value={bookName}
                  onChange={e => setBookName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="bookJalur">Pilih Jalur</label>
                <select
                  id="bookJalur"
                  value={bookJalur}
                  onChange={e => setBookJalur(e.target.value)}
                  required
                >
                  <option value="">— Pilih Jalur —</option>
                  <option value="rajeg">Jalur 1: RAJEG (Wonosobo)</option>
                  <option value="bubulak">Jalur 2: BUBULAK (Wonosobo)</option>
                  <option value="balaraja">Jalur 3: BALARAJA (Bobotsari)</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bookDate">Tanggal Berangkat</label>
                <input
                  id="bookDate"
                  type="date"
                  value={bookDate}
                  onChange={e => setBookDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="bookSeats">Jumlah Kursi</label>
                <select
                  id="bookSeats"
                  value={bookSeats}
                  onChange={e => setBookSeats(e.target.value)}
                >
                  <option value="1">1 Kursi</option>
                  <option value="2">2 Kursi</option>
                  <option value="3">3 Kursi</option>
                  <option value="4">4 Kursi</option>
                  <option value="5">5 Kursi</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn-whatsapp booking-submit">
              <IconWhatsApp size={20} /> Pesan via WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3><IconLogo size={28} /> SEKEDAR <span>CALO</span></h3>
            <p>
              Agen resmi bus antar kota di Terminal Purbalingga.
              Melayani M-Dewantara Ayu, DAMRI, PBP, Sugeng Rahayu, dan Handoyo.
              Kios No. 21 & 22.
            </p>
            <div className="social-links">
              <a href={getWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="social-link wa" title="WhatsApp">
                <IconWhatsApp size={18} />
              </a>
              <a href="https://instagram.com/sekadarcalo" target="_blank" rel="noopener noreferrer" className="social-link ig" title="Instagram">
                <IconInstagram size={18} />
              </a>
              <a href="https://facebook.com/sekadarcalo" target="_blank" rel="noopener noreferrer" className="social-link fb" title="Facebook">
                <IconFacebook size={18} />
              </a>
              <a href="https://tiktok.com/@sekadarcalo" target="_blank" rel="noopener noreferrer" className="social-link tt" title="TikTok">
                <IconTikTok size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Bus Partner</h4>
            <ul>
              <li><a href="#bus">M-Dewantara Ayu</a></li>
              <li><a href="#bus">DAMRI</a></li>
              <li><a href="#bus">Pelita Baru Prima</a></li>
              <li><a href="#bus">Sugeng Rahayu</a></li>
              <li><a href="#bus">Handoyo</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Navigasi</h4>
            <ul>
              <li><a href="#home">Beranda</a></li>
              <li><a href="#rute">Rute</a></li>
              <li><a href="#keunggulan">Keunggulan</a></li>
              <li><a href="#tentang">Tentang</a></li>
              <li><a href="#lokasi">Lokasi</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Kontak</h4>
            <ul>
              <li><a href={getWhatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href="https://instagram.com/sekadarcalo" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://facebook.com/sekadarcalo" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://tiktok.com/@sekadarcalo" target="_blank" rel="noopener noreferrer">TikTok</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Sekedar Calo. All rights reserved.</p>
          <p>Agen Resmi Bus Antar Kota — Terminal Purbalingga</p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a href={getWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="whatsapp-float">
        <span className="wa-icon"><IconWhatsApp size={24} /></span>
        <span>Chat WhatsApp</span>
      </a>
    </>
  )
}

export default App
