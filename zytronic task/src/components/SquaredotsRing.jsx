const SquareDotBall = ({
  radius = 200,         // ball radius
  dot = 0.5,              // dot size (smaller = denser)
  color = "#1f8f6a",    // base color
  style = {},
}) => {
  const diameter = radius * 2;
  const dots = [];

  // Loop through a grid covering the circle area
  for (let x = -radius; x <= radius; x += dot * 2) {
    for (let y = -radius; y <= radius; y += dot * 2) {
      if (x * x + y * y <= radius * radius) {
        // distance from center
        const dist = Math.sqrt(x * x + y * y);
        const opacity = 1 - dist / radius; 
        dots.push({ x, y, opacity });
      }
    }
  }

  return (
    <div
      style={{
        position: "relative",
        width: diameter,
        height: diameter,
        ...style,
      }}
      className="mx-auto"
    >
      {dots.map((dotData, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: radius + dotData.x,
            top: radius + dotData.y,
            width: dot,
            height: dot,
            background: color,
            opacity: dotData.opacity,
          }}
        />
      ))}
    </div>
  );
};

export default SquareDotBall;
