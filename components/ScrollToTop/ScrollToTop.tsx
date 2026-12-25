'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToTop() {
  const pathname = usePathname();

  // ブラウザによるスクロール位置の復元を無効にする
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  // ページが変わるたびに上部へ移動
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
