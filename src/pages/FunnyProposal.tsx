import React, { useState, useRef, useEffect } from "react";
import "./FunnyProposal.css";

const funnyLines = [
  "Wait! Don't say No yet, I have cookies! 🍪",
  "I'll share my fries with you forever! 🍟",
  "C'mon, even Pikachu would say Yes! ⚡️",
  "Are you sure? My cat already likes you! 🐱",
  "If you say Yes, I'll dance like a minion! 🕺",
  "I'll let you pick the Netflix show every time! 🍿",
  "Even Spongebob is rooting for us! 🧽",
  "I promise to laugh at all your jokes! 😂",
  "Is your finger stuck on No? Try Yes! 😆",
  "I already told my mom you're the one... No pressure! 😳"
];

const noGifs = [
  "https://media.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif", // minion sad
  "https://media.giphy.com/media/l2JhGxQb7bHkZsWIo/giphy.gif", // pikachu
  "https://media.giphy.com/media/13CoXDiaCcCoyk/giphy.gif", // spongebob sad
  "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif", // crying cat
  "https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif", // minion dance
  "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif", // confused dog
  "https://media.giphy.com/media/1BXa2alBjrCXC/giphy.gif", // penguin
  "https://media.giphy.com/media/3osxY9kuM2NGUfvThe/giphy.gif", // spongebob jump
  "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif", // excited bear
  "https://media.giphy.com/media/xT8qBepJQzUjFEnoU8/giphy.gif" // happy minion
];

const yesGif = "https://media.giphy.com/media/BPJmthQ3YRwD6QqcVD/giphy.gif"; // cartoon heart success

const colors = ['#ff69b4', '#ff1493', '#ffd700', '#00ff7f', '#1e90ff', '#ff4500'];

type Particle = {
  x: number; y: number; angle: number; speed: number; radius: number;
  life: number; maxLife: number; color: string; gravity: number;
};

export const FunnyProposal: React.FC = () => {
  const [noClickCount, setNoClickCount] = useState(0);
  const [isEscaping, setIsEscaping] = useState(false);
  const [noPos, setNoPos] = useState<{ left: number; top: number } | null>(null);
  const [message, setMessage] = useState("");
  const [funnyImg, setFunnyImg] = useState(noGifs[0]);
  const [yesClicked, setYesClicked] = useState(false);
  const [hearts, setHearts] = useState<Array<{id: number, left: number, duration: number, size: number}>>([]);
  const [yesScale, setYesScale] = useState(1);
  const [noBtnText, setNoBtnText] = useState("No 😅");

  const noContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const fireworksRunning = useRef(false);
  const heartTicker = useRef<NodeJS.Timeout | null>(null);
  const intervalIds = useRef<NodeJS.Timeout[]>([]);

  // Hearts
  const createHeart = () => {
    const id = Math.random();
    setHearts(hs => [
      ...hs,
      {
        id,
        left: Math.random() * 100,
        duration: Math.random() * 2 + 3,
        size: Math.random() * 18 + 18,
      }
    ]);
    setTimeout(() => setHearts(hs => hs.filter(h => h.id !== id)), 5000);
  };

  // Yes button click
  const handleYes = () => {
    setMessage("Yay! 🥰 You said YES ❤️ You're awesome!");
    setFunnyImg(yesGif);
    setYesClicked(true);
    setNoBtnText("");
    setYesScale(1);
    launchFireworks();
    heartTicker.current = setInterval(createHeart, 300);
    setTimeout(() => heartTicker.current && clearInterval(heartTicker.current), 5000);
  };

  // No button click
  const handleNo = () => {
    let idx = noClickCount;
    if (idx < funnyLines.length) {
      setMessage(funnyLines[idx]);
      setFunnyImg(noGifs[Math.min(idx, noGifs.length - 1)]);
      setYesScale(1 + idx * 0.1);
      if (idx >= 8) setNoBtnText("Really? 😭");
      else if (idx >= 6) setNoBtnText("Still No? 😢");
      else if (idx >= 3) setNoBtnText("No? 🤔");
    } else {
      setMessage("Okay, that's it! You MUST say Yes! 😎");
      setFunnyImg(noGifs[Math.floor(Math.random() * noGifs.length)]);
    }
    setNoClickCount(c => c + 1);

    if (noClickCount + 1 >= 3) startEscaping();
  };

  // Escaping logic
  function getSafeBoundaries() {
    const buttonWidth = noContainerRef.current?.offsetWidth ?? 120;
    const buttonHeight = noContainerRef.current?.offsetHeight ?? 45;
    const padding = 20;
    return {
      minX: padding,
      maxX: window.innerWidth - buttonWidth - padding,
      minY: padding,
      maxY: window.innerHeight - buttonHeight - padding
    };
  }

  function moveToRandomPosition() {
    if (!isEscaping) return;
    const boundaries = getSafeBoundaries();
    let x = Math.random() * (boundaries.maxX - boundaries.minX) + boundaries.minX;
    let y = Math.random() * (boundaries.maxY - boundaries.minY) + boundaries.minY;
    const currentRect = noContainerRef.current?.getBoundingClientRect();
    const minDistance = 150;
    let attempts = 0;
    while (attempts < 10 && currentRect) {
      const distance = Math.sqrt(
        Math.pow(x - currentRect.left, 2) + Math.pow(y - currentRect.top, 2)
      );
      if (distance >= minDistance) break;
      x = Math.random() * (boundaries.maxX - boundaries.minX) + boundaries.minX;
      y = Math.random() * (boundaries.maxY - boundaries.minY) + boundaries.minY;
      attempts++;
    }
    setNoPos({ left: x, top: y });
  }

  function startEscaping() {
    if (isEscaping) return;
    setIsEscaping(true);
    moveToRandomPosition();
    setTimeout(() => {
      if (!noContainerRef.current) return;
      noContainerRef.current.addEventListener("mouseover", moveToRandomPosition);
      noContainerRef.current.addEventListener("touchstart", moveToRandomPosition);
    }, 100);

    const i = setInterval(() => {
      if (isEscaping && Math.random() < 0.3) moveToRandomPosition();
    }, 2000);
    intervalIds.current.push(i);
  }

  // Fireworks
  function launchFireworks() {
    if (fireworksRunning.current) return;
    fireworksRunning.current = true;
    for (let burst = 0; burst < 5; burst++) {
      setTimeout(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const width = canvas.width;
        const height = canvas.height;
        const centerX = Math.random() * width;
        const centerY = Math.random() * (height * 0.6) + height * 0.2;
        for (let i = 0; i < 50; i++) {
          particles.current.push({
            x: centerX,
            y: centerY,
            angle: Math.random() * 2 * Math.PI,
            speed: Math.random() * 8 + 3,
            radius: Math.random() * 3 + 1,
            life: 120,
            maxLife: 120,
            color: colors[Math.floor(Math.random() * colors.length)],
            gravity: 0.02
          });
        }
      }, burst * 800);
    }
    requestAnimationFrame(drawFireworks);
  }

  function drawFireworks() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.current.forEach((p, i) => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed + p.gravity * (p.maxLife - p.life);
      p.speed *= 0.99;
      p.life--;
      const alpha = p.life / p.maxLife;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
      if (p.life <= 0) particles.current[i] = null!;
    });
    particles.current = particles.current.filter(Boolean);
    if (particles.current.length > 0) {
      requestAnimationFrame(drawFireworks);
    } else {
      fireworksRunning.current = false;
    }
  }

  // Resize canvas and move noBtn if needed
  useEffect(() => {
    function resizeCanvas() {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
      if (isEscaping && noContainerRef.current) {
        const boundaries = getSafeBoundaries();
        const rect = noContainerRef.current.getBoundingClientRect();
        if (
          rect.left < boundaries.minX ||
          rect.left > boundaries.maxX ||
          rect.top < boundaries.minY ||
          rect.top > boundaries.maxY
        ) {
          moveToRandomPosition();
        }
      }
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
    // eslint-disable-next-line
  }, [isEscaping]);

  // Initial floating hearts
  useEffect(() => {
    const id = setInterval(() => {
      if (Math.random() < 0.1) createHeart();
    }, 2000);
    return () => clearInterval(id);
  }, []);

  // Cleanup intervals/listeners on unmount
  useEffect(() => {
    return () => {
      if (heartTicker.current) clearInterval(heartTicker.current);
      intervalIds.current.forEach(i => clearInterval(i));
      if (noContainerRef.current) {
        noContainerRef.current.removeEventListener("mouseover", moveToRandomPosition);
        noContainerRef.current.removeEventListener("touchstart", moveToRandomPosition);
      }
    };
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (!isEscaping) setNoPos(null);
  }, [isEscaping]);

  return (
    <>
      <div className="container">
        <h1 className="proposal-title">Will you be my favorite human? 🦄</h1>
        <div className="buttons-container">
          <button
            className="yesBtn"
            onClick={handleYes}
            disabled={yesClicked}
            style={{
              transform: `scale(${yesScale})`,
              background: yesClicked ? "linear-gradient(45deg, #ff69b4, #ff1493)" : undefined,
            }}
          >
            {yesClicked ? "You made me happy! 💕" : "Yes! 💖"}
          </button>
          {!yesClicked && (
            <div
              className={`no-container${isEscaping ? " escaped" : ""}`}
              ref={noContainerRef}
              style={isEscaping && noPos ? { left: noPos.left, top: noPos.top } : {}}
              onClick={handleNo}
              tabIndex={0}
            >
              <button className="noBtn">{noBtnText}</button>
            </div>
          )}
        </div>
        <div className="message">{message}</div>
        <div className="image-container">
          <img className="funnyImg" src={funnyImg} alt="Funny reaction" />
        </div>
      </div>

      {/* Floating hearts */}
      {hearts.map(h => (
        <div
          key={h.id}
          className="heart"
          style={{
            left: `${h.left}vw`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
            top: "90vh"
          }}
        >
          💖
        </div>
      ))}

      {/* Fireworks canvas (only renders after YES) */}
      <canvas
        ref={canvasRef}
        width={typeof window !== "undefined" ? window.innerWidth : 1000}
        height={typeof window !== "undefined" ? window.innerHeight : 800}
        id="fireworks"
        style={{
          display: yesClicked ? "block" : "none",
        }}
      />
    </>
  );
};

export default FunnyProposal;