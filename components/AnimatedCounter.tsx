"use client";

import { useEffect, useState } from "react";

export default function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setValue((v) => {
        if (v >= target) {
          clearInterval(t);
          return target;
        }
        return v + Math.ceil(target / 20);
      });
    }, 50);
    return () => clearInterval(t);
  }, [target]);

  return (
    <div className="rounded-2xl bg-white p-5 text-center shadow-soft">
      <p className="text-3xl font-bold text-orange">{Math.min(value, target)}+</p>
      <p className="text-sm text-slate">{label}</p>
    </div>
  );
}
