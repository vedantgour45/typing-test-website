import React from 'react';
import { useTheme } from '../Context/ThemeContext';

const Keyboard = ({ mistakes = {} }) => {
  const { theme } = useTheme();
  
  const rows = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm']
  ];

  const getKeyColor = (key) => {
    const count = mistakes[key] || 0;
    if (count === 0) return 'rgba(255,255,255,0.05)';
    
    // Intensity based on count (capped at 5 for max red)
    const intensity = Math.min(count * 20, 100);
    return `rgba(255, 77, 77, ${intensity / 100})`;
  };

  return (
    <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '8px', 
        alignItems: 'center',
        padding: '2rem',
        background: 'rgba(0,0,0,0.1)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '600px',
        margin: '2rem auto'
    }}>
      <div style={{ marginBottom: '1rem', fontWeight: 800, opacity: 0.6, fontSize: '0.9rem', width: '100%', textAlign: 'center' }}>
        KEYBOARD HEATMAP (MISSING KEYS)
      </div>
      {rows.map((row, i) => (
        <div key={i} style={{ display: 'flex', gap: '8px', marginLeft: i === 1 ? '20px' : i === 2 ? '40px' : '0' }}>
          {row.map(key => (
            <div 
              key={key}
              style={{
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '8px',
                background: getKeyColor(key),
                border: `1px solid ${mistakes[key] ? '#ff4d4d' : theme.typeBoxText + '20'}`,
                color: mistakes[key] ? '#fff' : theme.textColor,
                fontWeight: 800,
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease'
              }}
            >
              {key}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Keyboard;
