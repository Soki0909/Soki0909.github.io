import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** 見出しが表示されるまで待つ時間の上限（ミリ秒） */
const MAX_WAIT_MS = 3000;
const INTERVAL_MS = 50;

/**
 * ページを移動したときのスクロール位置を整える
 * - #付きのURLなら、その見出しまで移動する
 *   （ページは遅れて読み込まれるため、見出しが現れるまで少し待つ）
 * - それ以外は、ページの先頭に戻す
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0 });
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    let waited = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(id);
      waited += INTERVAL_MS;
      if (target) {
        window.clearInterval(timer);
        target.scrollIntoView({ block: 'start' });
        target.focus({ preventScroll: true });
      } else if (waited >= MAX_WAIT_MS) {
        window.clearInterval(timer);
      }
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
