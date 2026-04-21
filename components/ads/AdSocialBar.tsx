'use client';
import { useEffect } from 'react';

export function AdSocialBar() {
  useEffect(() => {
    const srcs = ["https://pl29147467.profitablecpmratenetwork.com/0c/cf/9a/0ccf9a47288ba10f7ce29232097ba584.js", "https://pl29147469.profitablecpmratenetwork.com/32/83/48/328348f9a196b16a4bc629156df126e3.js"];
    const scripts = srcs.map((src) => {
      const s = document.createElement('script');
      s.src = src; s.async = true;
      document.head.appendChild(s);
      return s;
    });
    return () => scripts.forEach((s) => s.parentNode?.removeChild(s));
  }, []);
  return null;
}
