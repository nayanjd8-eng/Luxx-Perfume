import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="shrink-0 flex justify-between items-center px-6 h-12 border-t border-border bg-transparent z-10 font-mono text-[10.4px] uppercase text-ink/60 tracking-[0.1em]">
      <div>© {new Date().getFullYear()} LUXX PERFUMES</div>
      <div className="hidden md:block"></div>
      <div>INSPIRED_LUXURY.DEMOCRATIZED.</div>
    </footer>
  );
}
