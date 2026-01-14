import { useState, useEffect } from "react";
import ReactNipple from "react-nipple";

function Joystick({ onMove }) {
  const [axes, setAxes] = useState([0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    if (onMove) {
      onMove({ x: axes[0], y: axes[1] });
    }
  }, [axes, onMove]);

  const handleJoystickDir = (evt, data) => {
    const y_direction = Math.sin(data.angle.radian);
    const x_direction = Math.cos(data.angle.radian); // Removed the negative sign

    const deadzoneAdjustedY = Math.abs(y_direction) <= 0.2 ? 0 : y_direction;
    const deadzoneAdjustedX = Math.abs(x_direction) <= 0.2 ? 0 : x_direction;

    // Fixed direction interpretation
    const x = data.direction.x === "right" ? 1 : -1;
    const y = data.direction.y === "up" ? -1 : 1; // Changed the sign for y-axis

    const finalX = data.distance === 0 ? 0 : deadzoneAdjustedX || x;
    const finalY = data.distance === 0 ? 0 : deadzoneAdjustedY || y;

    setAxes([finalX, finalY, 0, 0, 0, 0]);
  };

  const handleJoystickEnd = () => {
    setAxes([0, 0, 0, 0, 0, 0]);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "20px",
        width: "150px",
        height: "150px",
        backgroundColor: "rgba(240, 240, 240, 0.7)",
        borderRadius: "50%",
        overflow: "hidden",
        zIndex: 1000,
        touchAction: "none",
      }}
    >
      <ReactNipple
        options={{
          mode: "static",
          color: "hsl(219, 84%, 56%)",
          position: { top: "50%", left: "50%" },
          size: 100,
          threshold: 0.1,
        }}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
        }}
        onEnd={handleJoystickEnd}
        onDir={handleJoystickDir}
        onMove={handleJoystickDir}
      />
    </div>
  );
}

export default Joystick;
