"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carrega a lib só no cliente, em chunk separado, fora do caminho crítico.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );
  const [running, setRunning] = useState(true);

  useEffect(() => {
    // Sem listener de resize depois que a animação termina.
    // Com reduced motion o tamanho nunca é definido, então nada é renderizado.
    if (!running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [running]);

  // Desmonta o canvas e o loop de animação ao terminar (ou se há reduced motion).
  if (!size || !running) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setRunning(false)}
      className="pointer-events-none"
    />
  );
}
