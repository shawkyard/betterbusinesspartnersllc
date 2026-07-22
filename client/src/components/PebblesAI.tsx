/**
 * PebblesAI — Real photo mascot of Pebbles the Yorkie
 * Pebbles starts at the left edge of the screen, slowly trots right,
 * pauses occasionally, then reaches Alma and playfully bugs her.
 * After a moment she retreats and starts over.
 */
import { useEffect, useRef, useState } from 'react';

const PEBBLES_IMG = '/manus-storage/pebbles-real_a2bf1a56.png';

type Phase = 'walking' | 'pausing' | 'arriving' | 'retreating';

const PEBBLES_QUIPS = [
  "Woof! 🐾",
  "Hey Alma! 🐶",
  "Play with me!",
  "*wags tail* 🐕",
  "Purrrr... wait, I'm a dog!",
  "I'm Pebbles AI! 🐾",
  "Notice me! 🐶",
  "Pet me please! 🐾",
];

function SpeechBubble({ text, visible }: { text: string; visible: boolean }) {
  return (
    <div style={{
      position: 'absolute',
      bottom: '90px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(10,10,26,0.95)',
      border: '1px solid rgba(249,115,22,0.4)',
      borderRadius: '12px 12px 12px 4px',
      padding: '6px 10px',
      fontSize: '11px',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontWeight: 700,
      color: 'white',
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.3s ease',
      pointerEvents: 'none',
      zIndex: 10001,
    }}>
      {text}
      <div style={{
        position: 'absolute',
        bottom: '-7px',
        left: '12px',
        width: 0, height: 0,
        borderLeft: '6px solid transparent',
        borderRight: '6px solid transparent',
        borderTop: '7px solid rgba(249,115,22,0.4)',
      }} />
    </div>
  );
}

export default function PebblesAI() {
  const [x, setX] = useState(-100);
  const [phase, setPhase] = useState<Phase>('walking');
  const [bubbleText, setBubbleText] = useState('');
  const [showBubble, setShowBubble] = useState(false);
  const [bobFrame, setBobFrame] = useState(0);
  const rafRef = useRef<number>(0);
  const xRef = useRef(-100);
  const phaseRef = useRef<Phase>('walking');
  const phaseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getAlmaX = () => window.innerWidth - 180;

  const clearPhaseTimer = () => {
    if (phaseTimer.current) clearTimeout(phaseTimer.current);
  };

  const setPhaseAndRef = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const showQuip = (text: string) => {
    setBubbleText(text);
    setShowBubble(true);
    setTimeout(() => setShowBubble(false), 2200);
  };

  useEffect(() => {
    let lastTime = performance.now();
    let bobTick = 0;
    const WALK_SPEED = 0.12;   // very slow walk
    const RETREAT_SPEED = 0.18; // slow retreat

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      bobTick += dt;
      setBobFrame(Math.floor(bobTick / 200) % 2); // bob every 200ms

      if (phaseRef.current === 'walking') {
        const target = getAlmaX();
        xRef.current += WALK_SPEED * dt;
        // Stop 90px away from Alma — close enough for a hug, not ramming
        if (xRef.current >= target - 90) {
          xRef.current = target - 90;
          setPhaseAndRef('arriving');
          showQuip(PEBBLES_QUIPS[Math.floor(Math.random() * PEBBLES_QUIPS.length)]);
          clearPhaseTimer();
          // Stay for 5-8 seconds (the hug), then slowly retreat
          phaseTimer.current = setTimeout(() => {
            setPhaseAndRef('retreating');
          }, 5000 + Math.random() * 3000);
        }
        setX(xRef.current);
      } else if (phaseRef.current === 'retreating') {
        xRef.current -= RETREAT_SPEED * dt;
        if (xRef.current <= -100) {
          xRef.current = -100;
          setPhaseAndRef('walking');
        }
        setX(xRef.current);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const pauseInterval = setInterval(() => {
      if (phaseRef.current === 'walking') {
        setPhaseAndRef('pausing');
        clearPhaseTimer();
        phaseTimer.current = setTimeout(() => {
          if (phaseRef.current === 'pausing') setPhaseAndRef('walking');
        }, 1500 + Math.random() * 2000); // longer pauses
      }
    }, 10000 + Math.random() * 8000); // pause less often

    const quipInterval = setInterval(() => {
      if (phaseRef.current === 'walking' || phaseRef.current === 'pausing') {
        showQuip(PEBBLES_QUIPS[Math.floor(Math.random() * PEBBLES_QUIPS.length)]);
      }
    }, 14000 + Math.random() * 8000);

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      clearInterval(pauseInterval);
      clearInterval(quipInterval);
      clearPhaseTimer();
    };
  }, []);

  const isMoving = phase === 'walking' || phase === 'retreating';
  const facingLeft = phase === 'retreating';
  const isArrived = phase === 'arriving';

  // Subtle bob: alternate between 0 and -2px vertical offset when walking
  const bobY = isMoving ? (bobFrame === 0 ? 0 : -2) : 0;
  // Gentle lean toward Alma when arrived (not a shake)
  const tilt = isArrived ? 'rotate(-5deg)' : 'rotate(0deg)';

  return (
    <>
      <style>{`
        @keyframes pebblesWag {
          0%   { transform: rotate(-15deg); }
          100% { transform: rotate(15deg); }
        }
        @keyframes pebblesShake {
          0%   { transform: translateX(0px) rotate(-8deg); }
          50%  { transform: translateX(3px) rotate(8deg); }
          100% { transform: translateX(0px) rotate(-8deg); }
        }
      `}</style>

      <div
        style={{
          position: 'fixed',
          bottom: `${20 + bobY}px`,
          left: `${x}px`,
          zIndex: 9998,
          pointerEvents: 'none',
          transform: `${facingLeft ? 'scaleX(-1)' : 'scaleX(1)'} ${tilt}`,
          transition: 'transform 0.3s ease',
          // No shaking when arrived — just a gentle lean
        animation: 'none',
        }}
      >
        <SpeechBubble text={bubbleText} visible={showBubble} />

        {/* Real Pebbles photo */}
        <img
          src={PEBBLES_IMG}
          alt="Pebbles AI"
          style={{
            width: '80px',
            height: '80px',
            objectFit: 'cover',
            objectPosition: 'center top',
            borderRadius: '50%',
            border: '2px solid rgba(249,115,22,0.6)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.5), 0 0 0 3px rgba(249,115,22,0.15)',
            display: 'block',
          }}
        />

        {/* Label */}
        <div style={{
          textAlign: 'center',
          fontSize: '9px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          color: 'rgba(255,255,255,0.85)',
          background: 'rgba(0,0,0,0.6)',
          borderRadius: '10px',
          padding: '2px 6px',
          marginTop: '4px',
          letterSpacing: '0.04em',
        }}>
          Pebbles AI 🐾
        </div>
      </div>
    </>
  );
}
