export type GuideIconName =
  | 'federation'
  | 'championship'
  | 'olympic-gate'
  | 'engine-pulse'
  | 'load-barbell'
  | 'chronograph'
  | 'watch-buttons'
  | 'watch-touch'
  | 'landscape-phone'
  | 'fit-archive'
  | 'split-card'
  | 'strava-sync'
  | 'local-shield'
  | 'signal-warn'
  | 'check-node'
  | 'cross-node'
  | 'book-index'
  | 'ai-core'
  | 'info-node'
  | 'arrow-ne';

export function GuideIcon({
  name,
  size = 18,
  className = '',
}: {
  name: GuideIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {renderIcon(name)}
    </svg>
  );
}

function renderIcon(name: GuideIconName) {
  switch (name) {
    case 'federation':
      return (
        <>
          <polygon
            points="12,2.5 18.7,5.3 21.5,12 18.7,18.7 12,21.5 5.3,18.7 2.5,12 5.3,5.3"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <ellipse cx="12" cy="12" rx="4.2" ry="9.3" />
          <line x1="2.8" y1="12" x2="21.2" y2="12" />
          <line x1="5.2" y1="7.5" x2="18.8" y2="7.5" opacity={0.55} />
          <line x1="5.2" y1="16.5" x2="18.8" y2="16.5" opacity={0.55} />
          <rect x="10.8" y="10.8" width="2.4" height="2.4" fill="currentColor" stroke="none" />
        </>
      );

    case 'championship':
      return (
        <>
          <polygon
            points="12,2.5 20.5,7 18.5,17.5 12,21.5 5.5,17.5 3.5,7"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <polygon
            points="13,6.5 8,13 11.7,13 11,17.5 16,11 12.3,11"
            fill="currentColor"
            fillOpacity={0.28}
          />
        </>
      );

    case 'olympic-gate':
      return (
        <>
          <path d="M4 20h16" />
          <path d="M6.5 20v-7l5.5-5 5.5 5v7" fill="currentColor" fillOpacity={0.1} />
          <line x1="9.5" y1="20" x2="9.5" y2="15" />
          <line x1="14.5" y1="20" x2="14.5" y2="15" />
          <line x1="12" y1="8" x2="12" y2="3" />
          <polygon points="12,3 17,4.8 12,6.6" fill="currentColor" stroke="none" />
        </>
      );

    case 'engine-pulse':
      return (
        <>
          <polygon
            points="5,3 19,3 21.5,5.5 21.5,18.5 19,21 5,21 2.5,18.5 2.5,5.5"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <polyline points="4.5,12.5 7.8,12.5 9.8,7.8 12.3,16.4 14.7,10.2 16.4,12.5 19.5,12.5" />
          <rect x="18.2" y="5.4" width="1.6" height="1.6" fill="currentColor" stroke="none" />
        </>
      );

    case 'load-barbell':
      return (
        <>
          <line x1="2.5" y1="12" x2="21.5" y2="12" strokeWidth={1.9} />
          <rect x="4" y="6.8" width="2.4" height="10.4" fill="currentColor" fillOpacity={0.22} />
          <rect x="7" y="8.4" width="1.8" height="7.2" fill="currentColor" fillOpacity={0.12} />
          <rect x="17.6" y="6.8" width="2.4" height="10.4" fill="currentColor" fillOpacity={0.22} />
          <rect x="15.2" y="8.4" width="1.8" height="7.2" fill="currentColor" fillOpacity={0.12} />
          <polyline points="10.5,6.2 12,4.4 13.5,6.2" opacity={0.75} />
          <polyline points="10.5,17.8 12,19.6 13.5,17.8" opacity={0.75} />
        </>
      );

    case 'chronograph':
      return (
        <>
          <line x1="9.5" y1="2.5" x2="14.5" y2="2.5" />
          <line x1="12" y1="2.5" x2="12" y2="5" />
          <line x1="17.6" y1="5.2" x2="19.6" y2="7.2" />
          <polygon
            points="9,5 15,5 20,10 20,16 15,21 9,21 4,16 4,10"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <line x1="12" y1="13" x2="12" y2="8.6" />
          <line x1="12" y1="13" x2="15.6" y2="14.8" />
          <rect x="11.1" y="12.1" width="1.8" height="1.8" fill="currentColor" stroke="none" />
        </>
      );

    case 'watch-buttons':
      return (
        <>
          {/* Straps */}
          <path d="M9 2.5h6M9 21.5h6" opacity={0.6} />
          {/* 5 physical buttons: 3 left, 2 right */}
          <line x1="3.4" y1="8.2" x2="5.1" y2="9.1" strokeWidth={1.9} />
          <line x1="2.8" y1="12" x2="4.6" y2="12" strokeWidth={1.9} />
          <line x1="3.4" y1="15.8" x2="5.1" y2="14.9" strokeWidth={1.9} />
          <line x1="18.9" y1="9.1" x2="20.6" y2="8.2" strokeWidth={1.9} />
          <line x1="18.9" y1="14.9" x2="20.6" y2="15.8" strokeWidth={1.9} />
          {/* Bezel */}
          <circle cx="12" cy="12" r="7" fill="currentColor" fillOpacity={0.1} />
          <polyline points="8.5,12.5 10.5,12.5 11.7,9.5 13.1,14.5 14.3,12 15.5,12" />
        </>
      );

    case 'watch-touch':
      return (
        <>
          {/* Straps */}
          <path d="M9 2.5h6M9 21.5h6" opacity={0.6} />
          {/* 2 right buttons */}
          <line x1="19" y1="9.1" x2="20.8" y2="8.2" strokeWidth={1.9} />
          <line x1="19" y1="14.9" x2="20.8" y2="15.8" strokeWidth={2.2} />
          {/* Bezel */}
          <circle cx="12" cy="12" r="7" fill="currentColor" fillOpacity={0.1} />
          {/* Highlighted 4 o'clock LAP arc */}
          <path d="M16.8 13.2a4.9 4.9 0 0 1-3.1 3.4" strokeWidth={2.2} />
          <rect x="8.8" y="9.2" width="4.4" height="1.5" fill="currentColor" stroke="none" opacity={0.75} />
          <rect x="8.8" y="12.2" width="3" height="1.3" fill="currentColor" stroke="none" opacity={0.5} />
        </>
      );

    case 'landscape-phone':
      return (
        <>
          <polygon
            points="3.5,6.5 20.5,6.5 22,8 22,16 20.5,17.5 3.5,17.5 2,16 2,8"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <line x1="5" y1="10.2" x2="5" y2="13.8" />
          <rect x="7.5" y="9.5" width="3.5" height="5" fill="currentColor" fillOpacity={0.18} />
          <rect x="12.2" y="9.5" width="3.5" height="5" fill="currentColor" fillOpacity={0.18} />
          <rect x="16.9" y="9.5" width="2.5" height="5" fill="currentColor" fillOpacity={0.18} />
        </>
      );

    case 'fit-archive':
      return (
        <>
          <polygon
            points="5,3 15,3 19.5,7.5 19.5,21 5,21"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <polyline points="14.5,3 14.5,8 19.5,8" />
          <line x1="9" y1="6.5" x2="11" y2="6.5" />
          <line x1="9" y1="9.5" x2="11" y2="9.5" />
          <rect x="8.5" y="12.8" width="7" height="1.8" fill="currentColor" stroke="none" opacity={0.85} />
          <rect x="8.5" y="16" width="4.5" height="1.6" fill="currentColor" stroke="none" opacity={0.55} />
        </>
      );

    case 'split-card':
      return (
        <>
          <polygon
            points="5.5,2.5 18.5,2.5 19.5,3.5 19.5,20.5 18.5,21.5 5.5,21.5 4.5,20.5 4.5,3.5"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <rect x="7.2" y="5.5" width="9.6" height="3.2" fill="currentColor" fillOpacity={0.22} />
          <line x1="7.2" y1="11.8" x2="16.8" y2="11.8" />
          <line x1="7.2" y1="14.8" x2="14.2" y2="14.8" opacity={0.75} />
          <line x1="7.2" y1="17.8" x2="12" y2="17.8" opacity={0.55} />
        </>
      );

    case 'strava-sync':
      return (
        <>
          <polygon
            points="4,4 20,4 21.5,5.5 21.5,18.5 20,20 4,20 2.5,18.5 2.5,5.5"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <polyline points="7.5,14.5 12,8.5 16.5,14.5" strokeWidth={1.8} />
          <line x1="8" y1="16.8" x2="16" y2="16.8" opacity={0.65} />
        </>
      );

    case 'local-shield':
      return (
        <>
          <polygon
            points="12,2.5 20,6 20,13.5 12,21.5 4,13.5 4,6"
            fill="currentColor"
            fillOpacity={0.12}
          />
          <polyline points="8.6,11.6 11,14 15.8,9" strokeWidth={1.8} />
        </>
      );

    case 'signal-warn':
      return (
        <>
          <polygon
            points="12,2.8 21.2,12 12,21.2 2.8,12"
            fill="currentColor"
            fillOpacity={0.12}
          />
          <line x1="12" y1="8.2" x2="12" y2="13.2" strokeWidth={1.8} />
          <rect x="11" y="15.1" width="2" height="2" fill="currentColor" stroke="none" />
        </>
      );

    case 'check-node':
      return (
        <>
          <polygon
            points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
            fill="currentColor"
            fillOpacity={0.12}
          />
          <polyline points="8.2,12.2 10.9,14.9 16,9.4" strokeWidth={1.9} />
        </>
      );

    case 'cross-node':
      return (
        <>
          <polygon
            points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
            fill="currentColor"
            fillOpacity={0.12}
          />
          <line x1="9" y1="9" x2="15" y2="15" strokeWidth={1.8} />
          <line x1="15" y1="9" x2="9" y2="15" strokeWidth={1.8} />
        </>
      );

    case 'book-index':
      return (
        <>
          <rect x="3.5" y="3.5" width="7.2" height="7.2" fill="currentColor" fillOpacity={0.18} />
          <rect x="13.3" y="3.5" width="7.2" height="7.2" fill="currentColor" fillOpacity={0.08} />
          <rect x="3.5" y="13.3" width="7.2" height="7.2" fill="currentColor" fillOpacity={0.08} />
          <rect x="13.3" y="13.3" width="7.2" height="7.2" fill="currentColor" fillOpacity={0.18} />
        </>
      );

    case 'ai-core':
      return (
        <>
          <polygon
            points="12,2.5 21.5,12 12,21.5 2.5,12"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <line x1="12" y1="2.5" x2="12" y2="8.2" />
          <line x1="12" y1="15.8" x2="12" y2="21.5" />
          <line x1="2.5" y1="12" x2="8.2" y2="12" />
          <line x1="15.8" y1="12" x2="21.5" y2="12" />
          <rect x="9.6" y="9.6" width="4.8" height="4.8" fill="currentColor" fillOpacity={0.35} />
        </>
      );

    case 'info-node':
      return (
        <>
          <polygon
            points="6,3.5 18,3.5 20.5,6 20.5,18 18,20.5 6,20.5 3.5,18 3.5,6"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <rect x="11" y="7.5" width="2" height="2" fill="currentColor" stroke="none" />
          <line x1="12" y1="11.2" x2="12" y2="16.5" strokeWidth={1.8} />
        </>
      );

    case 'arrow-ne':
      return (
        <>
          <line x1="6.5" y1="17.5" x2="17" y2="7" strokeWidth={1.8} />
          <polyline points="9.5,6.5 17.5,6.5 17.5,14.5" strokeWidth={1.8} />
        </>
      );
  }
}
