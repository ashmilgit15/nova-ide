export default function Logo({ size = 40, animated = true }) {
  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Animated Background Glow */}
      {animated && (
        <div className="absolute inset-0 blur-xl opacity-50 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
        </div>
      )}
      
      {/* Main Logo */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative z-10 ${animated ? 'animate-float' : ''}`}
      >
        {/* Gradient Definitions */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
          
          <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          {/* Animated gradient for pulsing effect */}
          <linearGradient id="animatedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA">
              <animate attributeName="stop-color" values="#60A5FA; #A78BFA; #F472B6; #60A5FA" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="50%" stopColor="#A78BFA">
              <animate attributeName="stop-color" values="#A78BFA; #F472B6; #60A5FA; #A78BFA" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#F472B6">
              <animate attributeName="stop-color" values="#F472B6; #60A5FA; #A78BFA; #F472B6" dur="3s" repeatCount="indefinite" />
            </stop>
          </linearGradient>
        </defs>

        {/* Outer Ring - Rotating */}
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="url(#gradient1)"
          strokeWidth="2"
          fill="none"
          opacity="0.3"
        >
          {animated && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 50 50"
              to="360 50 50"
              dur="20s"
              repeatCount="indefinite"
            />
          )}
        </circle>

        {/* Middle Ring - Counter Rotating */}
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke="url(#gradient2)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
          strokeDasharray="5,5"
        >
          {animated && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="360 50 50"
              to="0 50 50"
              dur="15s"
              repeatCount="indefinite"
            />
          )}
        </circle>

        {/* Central Hexagon - Main Shape */}
        <path
          d="M 50 15 L 70 30 L 70 60 L 50 75 L 30 60 L 30 30 Z"
          fill="url(#animatedGradient)"
          stroke="url(#gradient1)"
          strokeWidth="2"
          filter="url(#glow)"
        >
          {animated && (
            <>
              <animate
                attributeName="opacity"
                values="1; 0.8; 1"
                dur="2s"
                repeatCount="indefinite"
              />
            </>
          )}
        </path>

        {/* Inner Hexagon - Depth */}
        <path
          d="M 50 25 L 63 35 L 63 55 L 50 65 L 37 55 L 37 35 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.3"
        />

        {/* Neural Network Lines */}
        <g opacity="0.6">
          <line x1="50" y1="35" x2="50" y2="45" stroke="url(#gradient1)" strokeWidth="2">
            {animated && (
              <animate
                attributeName="opacity"
                values="0.3; 1; 0.3"
                dur="1.5s"
                repeatCount="indefinite"
              />
            )}
          </line>
          <line x1="50" y1="55" x2="50" y2="65" stroke="url(#gradient1)" strokeWidth="2">
            {animated && (
              <animate
                attributeName="opacity"
                values="0.3; 1; 0.3"
                dur="1.5s"
                begin="0.3s"
                repeatCount="indefinite"
              />
            )}
          </line>
          <line x1="40" y1="45" x2="45" y2="50" stroke="url(#gradient2)" strokeWidth="2">
            {animated && (
              <animate
                attributeName="opacity"
                values="0.3; 1; 0.3"
                dur="1.5s"
                begin="0.6s"
                repeatCount="indefinite"
              />
            )}
          </line>
          <line x1="55" y1="50" x2="60" y2="45" stroke="url(#gradient2)" strokeWidth="2">
            {animated && (
              <animate
                attributeName="opacity"
                values="0.3; 1; 0.3"
                dur="1.5s"
                begin="0.9s"
                repeatCount="indefinite"
              />
            )}
          </line>
        </g>

        {/* AI Spark Points */}
        <circle cx="50" cy="40" r="2" fill="#FFFFFF">
          {animated && (
            <animate
              attributeName="r"
              values="2; 3; 2"
              dur="1s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <circle cx="45" cy="50" r="1.5" fill="#60A5FA">
          {animated && (
            <animate
              attributeName="r"
              values="1.5; 2.5; 1.5"
              dur="1.2s"
              begin="0.3s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <circle cx="55" cy="50" r="1.5" fill="#A78BFA">
          {animated && (
            <animate
              attributeName="r"
              values="1.5; 2.5; 1.5"
              dur="1.2s"
              begin="0.6s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <circle cx="50" cy="60" r="2" fill="#F472B6">
          {animated && (
            <animate
              attributeName="r"
              values="2; 3; 2"
              dur="1s"
              begin="0.5s"
              repeatCount="indefinite"
            />
          )}
        </circle>

        {/* Central Dot - Power Symbol */}
        <circle cx="50" cy="50" r="3" fill="#FFFFFF">
          {animated && (
            <animate
              attributeName="opacity"
              values="1; 0.5; 1"
              dur="2s"
              repeatCount="indefinite"
            />
          )}
        </circle>
      </svg>

      {/* Corner Accents */}
      {animated && (
        <>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        </>
      )}
    </div>
  );
}
