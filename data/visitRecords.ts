// 1つの県の訪問記録の型
export type VisitRecord = {
    prefecture: string;
    visitDate: string;
    impression: string;
    gourmet: string[];
    spot: string[];
    photos: string[];
};

// 47都道府県の訪問記録を管理する型
export type VisitRecords = {
    [code: number]: VisitRecord;
};