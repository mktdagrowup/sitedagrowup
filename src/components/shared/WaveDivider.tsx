interface WaveDividerProps {
  variant?: 'wave' | 'curve' | 'slope';
  color?: 'white' | 'blue' | 'sky' | 'green' | 'yellow' | 'background';
  flip?: boolean;
  className?: string;
}

const colorMap = {
  white: 'hsl(0, 0%, 100%)',
  blue: 'hsl(217, 35%, 91%)',
  sky: 'hsl(197, 59%, 92%)',
  green: 'hsl(133, 35%, 90%)',
  yellow: 'hsl(47, 75%, 94%)',
  background: 'hsl(210, 20%, 98%)',
};

export function WaveDivider({
  variant = 'wave',
  color = 'white',
  flip = false,
  className = '',
}: WaveDividerProps) {
  const fillColor = colorMap[color];
  
  const renderPath = () => {
    switch (variant) {
      case 'curve':
        return (
          <path
            d="M0,64 C320,128 960,0 1440,64 L1440,128 L0,128 Z"
            fill={fillColor}
          />
        );
      case 'slope':
        return (
          <path
            d="M0,96 L1440,32 L1440,128 L0,128 Z"
            fill={fillColor}
          />
        );
      case 'wave':
      default:
        return (
          <path
            d="M0,64 C180,96 360,32 540,48 C720,64 900,96 1080,80 C1260,64 1350,96 1440,80 L1440,128 L0,128 Z"
            fill={fillColor}
          />
        );
    }
  };

  return (
    <div 
      className={`relative w-full overflow-hidden ${className}`}
      style={{ 
        marginTop: flip ? 0 : '-1px',
        marginBottom: flip ? '-1px' : 0,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
        className="block w-full h-12 md:h-16 lg:h-20"
        style={{
          transform: flip ? 'rotate(180deg)' : 'none',
        }}
      >
        {renderPath()}
      </svg>
    </div>
  );
}
