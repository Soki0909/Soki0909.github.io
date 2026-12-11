import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const NEW_SITE = 'https://9me.dev';
const SEEN_KEY = 'migration-notice-seen';

/** 新しいサイトの同じページ。旧 URL は新しいサイト側で対応するページへ転送される */
const useNewSiteUrl = () => {
  const { pathname, hash } = useLocation();
  return `${NEW_SITE}${pathname}${hash}`;
};

/**
 * 2026年12月に新しいポートフォリオ（9me.dev）へ移行したことを知らせる。
 * 最初に開いたときはダイアログで、移行先へ進むか、このまま旧サイトを見るかを選んでもらう。
 * 旧サイトを見ることにしたあとも、ページ上部の帯から移行先へ進める。
 */
const MigrationNotice = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const newSiteUrl = useNewSiteUrl();

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      // 保存できない環境では毎回出す
    }
    if (!seen) dialogRef.current?.showModal();
  }, []);

  const stayOnOldSite = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // 保存できなくても閉じる
    }
    dialogRef.current?.close();
  };

  return (
    <>
      <div className="bg-gray-900 text-white">
        <p className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-sm">
          <span>
            このポートフォリオは2026年12月に新しいサイトへ移行しました。
          </span>
          <a
            href={newSiteUrl}
            className="font-semibold underline underline-offset-4 hover:no-underline"
          >
            新しいポートフォリオへ →
          </a>
        </p>
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby="migration-title"
        onCancel={stayOnOldSite}
        className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-xl p-0 shadow-xl backdrop:bg-black/50"
      >
        <div className="p-6 text-gray-900">
          <h2 id="migration-title" className="text-lg font-bold">
            新しいポートフォリオへ移行しました
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            2026年12月に、ポートフォリオを新しいサイト（9me.dev）へ移行しました。最新の作品と活動は新しいサイトに載せています。このサイトは、2026年3月時点の内容のまま、以前のポートフォリオとして残しています。
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
            <a
              href={newSiteUrl}
              className="rounded-lg bg-gray-900 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-gray-700"
            >
              新しいポートフォリオへ
            </a>
            <button
              type="button"
              onClick={stayOnOldSite}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-100"
            >
              旧ポートフォリオを見る
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default MigrationNotice;
