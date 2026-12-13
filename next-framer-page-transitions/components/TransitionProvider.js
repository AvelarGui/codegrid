"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAnimate } from "framer-motion";

const TransitionContext = createContext(null);

const ease = [0.22, 1, 0.36, 1];
const duration = 1;

/**
 * No App Router o Next desmonta a página antiga assim que a rota muda,
 * então o `exit` do <AnimatePresence> não chega a rodar como no CRA.
 *
 * Por isso a lógica fica em duas fases controladas aqui:
 *   1. cobrir: a cortina sobe (scaleY 0 -> 1, origem embaixo) ANTES de navegar
 *   2. revelar: quando o pathname muda, a cortina recolhe (scaleY 1 -> 0, origem em cima)
 */
export function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [scope, animate] = useAnimate();
  const isAnimating = useRef(false);

  // Fase 2: roda no primeiro carregamento e toda vez que a rota muda.
  useEffect(() => {
    if (!scope.current) return;
    // originY 0 = transform-origin: top (troca instantânea, sem animar a origem)
    animate(
      scope.current,
      { scaleY: 0, originY: 0 },
      { duration, ease, originY: { duration: 0 } }
    ).then(() => {
      isAnimating.current = false;
    });
  }, [pathname, animate, scope]);

  // Fase 1: cobre a tela e só depois troca a rota.
  const navigate = useCallback(
    async (href) => {
      if (isAnimating.current || href === pathname) return;
      isAnimating.current = true;

      // originY 1 = transform-origin: bottom
      await animate(
        scope.current,
        { scaleY: [0, 1], originY: 1 },
        { duration, ease, originY: { duration: 0 } }
      );

      router.push(href);
    },
    [animate, pathname, router, scope]
  );

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      {/* Começa cobrindo a tela para revelar a primeira página. */}
      <div ref={scope} className="curtain" style={{ transform: "scaleY(1)" }} />
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const navigate = useContext(TransitionContext);
  if (!navigate) {
    throw new Error("usePageTransition precisa estar dentro de <TransitionProvider>");
  }
  return navigate;
}
