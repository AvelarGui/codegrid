"use client";

import Link from "next/link";
import { usePageTransition } from "./TransitionProvider";

export default function TransitionLink({ href, children, ...props }) {
  const navigate = usePageTransition();

  return (
    <Link
      href={href}
      {...props}
      // Só é chamado em navegação SPA: Cmd/Ctrl+clique e "abrir em nova aba" continuam normais.
      onNavigate={(e) => {
        e.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </Link>
  );
}
