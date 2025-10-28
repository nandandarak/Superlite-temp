import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isBreacher: boolean;
  breachTimer: number;
  opacity: number;
}

const DataContainmentAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    setCanvasSize();

    // Boundary shape parameters (rounded rectangle)
    const padding = 40;
    const boundaryWidth = canvas.width / window.devicePixelRatio - padding * 2;
    const boundaryHeight = canvas.height / window.devicePixelRatio - padding * 2;
    const boundaryX = padding;
    const boundaryY = padding;
    const cornerRadius = 20;

    // Initialize particles
    const particleCount = 40;
    const particles: Particle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: boundaryX + cornerRadius + Math.random() * (boundaryWidth - cornerRadius * 2),
        y: boundaryY + cornerRadius + Math.random() * (boundaryHeight - cornerRadius * 2),
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        isBreacher: i === 0, // First particle is the breacher
        breachTimer: 300 + Math.random() * 120,
        opacity: 0.7,
      });
    }
    particlesRef.current = particles;

    // Check if point is inside rounded rectangle
    const isInsideBoundary = (x: number, y: number): boolean => {
      const left = boundaryX + cornerRadius;
      const right = boundaryX + boundaryWidth - cornerRadius;
      const top = boundaryY + cornerRadius;
      const bottom = boundaryY + boundaryHeight - cornerRadius;

      // Check main rectangle area
      if (x >= left && x <= right && y >= boundaryY && y <= boundaryY + boundaryHeight) return true;
      if (y >= top && y <= bottom && x >= boundaryX && x <= boundaryX + boundaryWidth) return true;

      // Check corners (circle collision)
      const corners = [
        { cx: left, cy: top },
        { cx: right, cy: top },
        { cx: left, cy: bottom },
        { cx: right, cy: bottom },
      ];

      for (const corner of corners) {
        const dx = x - corner.cx;
        const dy = y - corner.cy;
        if (dx * dx + dy * dy <= cornerRadius * cornerRadius) return true;
      }

      return false;
    };

    // Draw boundary
    const drawBoundary = () => {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)'; // light gray
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.roundRect(boundaryX, boundaryY, boundaryWidth, boundaryHeight, cornerRadius);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    // Animation loop
    let frame = 0;
    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);

      // Draw boundary
      drawBoundary();

      // Update and draw particles
      particles.forEach((particle) => {
        // Breacher logic
        if (particle.isBreacher) {
          particle.breachTimer--;
          if (particle.breachTimer <= 0) {
            // Launch breach attempt
            const angle = Math.random() * Math.PI * 2;
            particle.vx = Math.cos(angle) * 4;
            particle.vy = Math.sin(angle) * 4;
            particle.breachTimer = 300 + Math.random() * 120;
          }
        }

        // Calculate next position
        const nextX = particle.x + particle.vx;
        const nextY = particle.y + particle.vy;

        // Check boundary collision
        if (!isInsideBoundary(nextX, nextY)) {
          // Reflect velocity (with some randomness for natural feel)
          const angle = Math.atan2(particle.vy, particle.vx);
          const reflectedAngle = angle + Math.PI + (Math.random() - 0.5) * 0.5;
          const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
          particle.vx = Math.cos(reflectedAngle) * speed * 0.8;
          particle.vy = Math.sin(reflectedAngle) * speed * 0.8;
          
          // Visual feedback on collision
          particle.opacity = 1;
        } else {
          particle.x = nextX;
          particle.y = nextY;
          
          // Fade opacity back to normal
          particle.opacity = Math.max(0.7, particle.opacity - 0.02);
        }

        // Add slight random variation to velocity (Brownian motion)
        if (!particle.isBreacher || particle.breachTimer > 60) {
          particle.vx += (Math.random() - 0.5) * 0.1;
          particle.vy += (Math.random() - 0.5) * 0.1;
          
          // Limit speed for non-breachers
          const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
          const maxSpeed = particle.isBreacher ? 6 : 2;
          if (speed > maxSpeed) {
            particle.vx = (particle.vx / speed) * maxSpeed;
            particle.vy = (particle.vy / speed) * maxSpeed;
          }
        }

        // Draw particle
        ctx.fillStyle = `rgba(34, 211, 238, ${particle.opacity})`; // teal glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.isBreacher ? 3 : 2, 0, Math.PI * 2);
        ctx.fill();

        // Add subtle glow for breacher
        if (particle.isBreacher && particle.breachTimer < 60) {
          ctx.fillStyle = `rgba(34, 211, 238, ${0.2 * particle.opacity})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, 8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      frame++;
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      setCanvasSize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="w-full h-[300px] md:h-[400px] flex items-center justify-center my-12">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ maxWidth: '600px' }}
      />
    </div>
  );
};

export default DataContainmentAnimation;
