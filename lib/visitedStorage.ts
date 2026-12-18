import type { VisitRecords } from '@/data/visitRecords';

// localStorageに保存するときのキー名
const STORAGE_KEY = 'tabinote-visit-records-v1';

// 訪問記録を読み込む
export function loadVisitRecords(): VisitRecords {
    if (typeof window === 'undefined') {
        return {};
    }

    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (!raw) return {};

        return JSON.parse(raw) as VisitRecords;
    } catch {
        return {};
    }
}

// 訪問記録を保存する
export function saveVisitRecords(records: VisitRecords): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(records),
        );
    } catch {
        // 保存できない場合もアプリが止まらないようにする
    }
}