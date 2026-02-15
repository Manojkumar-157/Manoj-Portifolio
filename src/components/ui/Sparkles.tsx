"use client";

import React, { useEffect, useRef } from "react";
// import { useMouse } from "@uidotdev/usehooks"; // Removed unused import

interface SparklesProps {
    color?: string;
    colors?: string[];
    count?: number;
    className?: string;
}

export const Sparkles: React.FC<SparklesProps> = ({
    color = "#FFF",
    colors = [], // New prop for multi-color support
    count = 50,
    className = "",
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mousePosition = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        class Particle {
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;
            opacity: number;
            grow: boolean;
            color: string;

            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                this.size = Math.random() * 3 + 0.5; // Slightly larger range
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 1; // Gentle upwards float
                this.opacity = Math.random() * 0.5 + 0.1;
                this.grow = Math.random() > 0.5;
                // Pick a random color if colors array acts provided, else use default color
                this.color = colors.length > 0
                    ? colors[Math.floor(Math.random() * colors.length)]
                    : color;
            }

            update(mouseX: number, mouseY: number) {
                // Mouse interaction
                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const maxDistance = 150; // Increased interaction range
                let force = (maxDistance - distance) / maxDistance;

                if (force < 0) force = 0;

                // Gentle repulsion/swirl effect
                const directionX = forceDirectionX * force * 1.5;
                const directionY = forceDirectionY * force * 1.5;

                this.x += this.speedX - directionX; // Push away slightly
                this.y += this.speedY - directionY;

                // Animate opacity (twinkle)
                if (this.opacity > 0.8) this.grow = false;
                if (this.opacity < 0.2) this.grow = true;
                if (this.grow) this.opacity += 0.005;
                else this.opacity -= 0.005;

                // Reset if out of bounds (wrap around or respawn at bottom)
                if (this.y < -10) {
                    this.y = canvas!.height + 10;
                    this.x = Math.random() * canvas!.width;
                }
                if (this.x > canvas!.width + 10 || this.x < -10) {
                    this.x = Math.random() * canvas!.width;
                }
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.opacity;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        const init = () => {
            particles = [];
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            if (!canvas || !ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle) => {
                particle.update(mousePosition.current.x, mousePosition.current.y);
                particle.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        };

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mousePosition.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
        }

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);

        handleResize();
        animate();

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, [color, colors, count]);

    return (
        <canvas
            ref={canvasRef}
            className={`absolute inset-0 z-0 pointer-events-none ${className}`}
        />
    );
};
