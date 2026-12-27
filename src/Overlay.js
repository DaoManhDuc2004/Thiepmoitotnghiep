import { useState } from 'react'
import { INVITATION_CONFIG } from './invitationConfig'

export default function Overlay({ isMobile, isPlaying, onToggleMusic }) {
  const [activePhoto, setActivePhoto] = useState(null)

  return (
    <>
      <div className="top-bar">
        <div className="top-badge">
          <GraduationCapIcon />
          <span>{INVITATION_CONFIG.badge}</span>
        </div>

        <div className="top-actions">
          <button
            type="button"
            className={`pill-btn ${isPlaying ? 'pill-btn--active' : ''}`}
            onClick={onToggleMusic}
            aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
          >
            <MusicIcon playing={isPlaying} />
            <span>{isPlaying ? 'Đang phát nhạc' : 'Bật nhạc'}</span>
          </button>
        </div>
      </div>

      <main className={`invitation-layout ${isMobile ? 'invitation-layout--mobile' : ''}`}>
        <section className="invitation-card" aria-label="Thông tin thiệp mời tốt nghiệp">
          <p className="card-kicker">{INVITATION_CONFIG.title}</p>
          <h1 className="graduate-name">{INVITATION_CONFIG.graduateName}</h1>

          <div className="gold-divider" />

          <p className="card-message">{INVITATION_CONFIG.message}</p>

          <div className="details-list">
            <div className="detail-row">
              <span className="detail-label">{INVITATION_CONFIG.dateLabel}</span>
              <span className="detail-value">{INVITATION_CONFIG.dateValue}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">{INVITATION_CONFIG.locationLabel}</span>
              <span className="detail-value">{INVITATION_CONFIG.locationValue}</span>
            </div>
            {INVITATION_CONFIG.dressCodeValue && (
              <div className="detail-row">
                <span className="detail-label">{INVITATION_CONFIG.dressCodeLabel}</span>
                <span className="detail-value">{INVITATION_CONFIG.dressCodeValue}</span>
              </div>
            )}
          </div>
        </section>

        <section className="photo-gallery" aria-label="Khoảnh khắc ngày ấy và bây giờ">
          {INVITATION_CONFIG.photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className={`polaroid-card polaroid-card--${index === 0 ? 'left' : 'right'}`}
              onClick={() => setActivePhoto(photo)}
            >
              <div className="polaroid-frame">
                <img src={photo.src} alt={`${photo.tag} - ${photo.caption}`} draggable={false} />
                <span className="polaroid-tag">{photo.tag}</span>
              </div>
              <p className="polaroid-caption">{photo.caption}</p>
            </button>
          ))}
        </section>
      </main>

      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePhoto(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActivePhoto(null)}
              aria-label="Đóng ảnh"
            >
              ✕
            </button>
            <img src={activePhoto.src} alt={activePhoto.caption} />
            <div className="lightbox-meta">
              <span className="polaroid-tag">{activePhoto.tag}</span>
              <p>{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function GraduationCapIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L2 8.5L12 14L22 8.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M6 11V16C6 17.8 8.7 19.5 12 19.5C15.3 19.5 18 17.8 18 16V11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M22 9V15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function MusicIcon({ playing }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 18V6L20 4V16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.5" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      {!playing && <path d="M3 3L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
    </svg>
  )
}
