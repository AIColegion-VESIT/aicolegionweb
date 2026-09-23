// src/council/components/StudentCard.jsx
// Portrait-style council member card — inspired by the editorial inspo reference.
// ─────────────────────────────────────────────────────────────────────────────

// ── Inline SVG social icons ───────────────────────────────────────────────────
const LinkedInIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const TwitterXIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
  </svg>
);

// Social icon definitions
const SOCIALS = [
  { key: 'linkedin',  Icon: LinkedInIcon,  label: 'LinkedIn'  },
  { key: 'github',    Icon: GitHubIcon,    label: 'GitHub'    },
  { key: 'instagram', Icon: InstagramIcon, label: 'Instagram' },
  { key: 'twitter',   Icon: TwitterXIcon,  label: 'Twitter'   },
];

// ── Placeholder silhouette (shown when no photo) ──────────────────────────────
const AvatarPlaceholder = () => (
  <div className="cp-card-avatar-placeholder" aria-hidden="true">
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* head */}
      <circle cx="26" cy="17" r="9" fill="rgba(220,201,166,0.85)" />
      {/* shoulders */}
      <path d="M4 46c0-12.15 9.85-22 22-22s22 9.85 22 22" fill="rgba(220,201,166,0.85)" />
    </svg>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
const StudentCard = ({ member, animDelay = 0 }) => {
  const style = animDelay > 0 ? { animationDelay: `${animDelay}ms` } : {};
  const isLeadCard = ['President', 'Vice President', 'Secretary', 'Deputy Secretary', 'Faculty Incharge'].includes(member.role);

  return (
    <article
      className={`cp-card cp-anim-fadein ${isLeadCard ? 'cp-card-lead-glow' : ''}`}
      style={style}
      aria-label={`${member.name}, ${member.role}`}
    >
      {/* ── Portrait photo / placeholder ── */}
      <div className="cp-card-avatar-wrap">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="cp-card-avatar-img"
            style={{
              objectFit: member.objectFit || 'cover',
              objectPosition: member.objectPosition || 'top center',
              '--base-scale': member.scale || 1,
              transformOrigin: member.transformOrigin || 'top center',
            }}
            loading="lazy"
          />
        ) : (
          <AvatarPlaceholder />
        )}
      </div>

      {/* ── Card footer: name, role, social icons ── */}
      <div className="cp-card-footer">
        <p className="cp-card-name">{member.name}</p>
        <p className={`cp-card-role ${['President', 'Vice President', 'Secretary', 'Deputy Secretary', 'Faculty Incharge'].includes(member.role) ? 'cp-card-role-lead' : member.role.includes('Head') ? 'cp-card-role-head' : ''}`}>
          {member.role}
        </p>

        <div className="cp-card-socials" role="list">
          {SOCIALS.map(({ key, Icon, label }) => {
            const href = member.social?.[key];
            if (!href || href === '#') return null;
            return (
              <a
                key={key}
                href={href}
                target={href === '#' ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={`${label} — ${member.name}`}
                className="cp-social-btn"
                role="listitem"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
};

export default StudentCard;
