import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"

gsap.registerPlugin(ScrollTrigger)

document.addEventListener("DOMContentLoaded", () => {
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
    });
    gsap.ticker.lagSmoothing(0);

    gsap.registerPlugin(ScrollTrigger);

    const stickySection = document.querySelector(".sticky");
    const stickyHeader = document.querySelector(".sticky-header");
    const cards = document.querySelectorAll(".card");
    const stickyHeight = window.innerHeight * 5;

    /* ===== VERSÃO 1: cards com atraso, subindo/descendo e girando =====

    // Um par [posições Y, rotações] por card, com 4 keyframes cada
    // (cardProgress * 3 percorre 3 trechos entre 4 pontos)
    const keyframes = 4;
    const transforms = Array.from(cards, () => [
        Array.from({ length: keyframes }, () => gsap.utils.random(-50, 50, 1)),  // yPercent
        Array.from({ length: keyframes }, () => gsap.utils.random(-45, 45, 1)),  // rotação (graus)
    ]);

    function animateCardsV1(progress) {
        cards.forEach((card,index) => {
            const delay = index * 0.1124;
            const cardProgress = Math.max(0, Math.min((progress - delay) * 2, 1));

            if(cardProgress > 0){
                const cardStartX = 25;
                const cardEndX = -650;
                const yPos = transforms[index][0];
                const rotations = transforms[index][1];

                const cardX =gsap.utils.interpolate(
                    cardStartX,
                    cardEndX,
                    cardProgress
                )

                const yProgress = cardProgress * 3;
                const yIndex = Math.min(Math.floor(yProgress), yPos.length - 2);
                const yInterpolation = yProgress - yIndex;
                const cardY = gsap.utils.interpolate(
                    yPos[yIndex],
                    yPos[yIndex + 1],
                    yInterpolation
                )

                const cardRotation = gsap.utils.interpolate(
                    rotations[yIndex],
                    rotations[yIndex + 1],
                    yInterpolation
                )

                gsap.set(card, {
                    xPercent: cardX,
                    yPercent: cardY,
                    rotation: cardRotation,
                    opacity: 1
                })
            }else{
                gsap.set(card, {opacity: 0})
            }
        })
    }

    ===== FIM DA VERSÃO 1 ===== */

    // ===== VERSÃO 2: cards em fila, um ao lado do outro =====
    // Todos começam em left: 100% (CSS). Cada card é deslocado pela sua posição
    // na fila e a fila inteira anda da direita para a esquerda com o scroll.
    const gap = 30; // espaço entre os cards (px)

    function animateCardsV2(progress) {
        const cardWidth = cards[0].offsetWidth;
        const rowWidth = cards.length * cardWidth + (cards.length - 1) * gap;
        // Distância para a fila entrar pela direita e sair toda pela esquerda
        const distance = window.innerWidth + rowWidth;

        cards.forEach((card, index) => {
            const offset = index * (cardWidth + gap); // posição do card na fila
            gsap.set(card, { x: offset - progress * distance });
        });
    }

    ScrollTrigger.create({
        trigger: stickySection,
        start: "top top",
        end: `+=${stickyHeight}px`,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
            const progress = self.progress;

            const maxTranslate = stickyHeader.offsetWidth - window.innerWidth;
            const translateX =  -progress * maxTranslate;
            gsap.set(stickyHeader, { x: translateX});

            // animateCardsV1(progress); // para voltar à versão 1, descomente o bloco acima e esta linha
            animateCardsV2(progress);
        }
    })
});
