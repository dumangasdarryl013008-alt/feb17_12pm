import React from "react";
import { Box } from "@mui/material";
import "./TimeAnimation.css";

const TimeAnimation = ({ animations }) => {
  if (!animations || animations.length === 0) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        right: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        pointerEvents: 'none',
      }}
    >
      {animations.map((animation, index) => {
        const color = animation.type === 'bonus' ? '#00FF41' : '#FF1744'; // Electric Green and Vibrant Red
        const text = animation.type === 'bonus' ? `+${animation.value}s` : `-${animation.value}s`;
        
        return (
          <Box
            key={animation.id}
            className="time-animation-item"
            sx={{
              color: color,
              fontSize: '3.5rem', // Significantly larger
              fontWeight: 900, // Extra bold
              animation: 'slideInOut 1s ease-in-out forwards',
              textShadow: `0 0 15px ${color}, 0 0 30px ${color}`, // Glow effect
              background: 'rgba(0,0,0,0.3)', // Slight background for contrast
              padding: '0 10px',
              borderRadius: '8px',
              border: `2px solid ${color}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 10px rgba(0,0,0,0.5)`,
              fontFamily: '"Roboto Mono", monospace',
            }}
          >
            {text}
          </Box>
        );
      })}
    </Box>
  );
};

export default TimeAnimation;
