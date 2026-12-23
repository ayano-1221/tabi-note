export type VisitRecord = {
    prefecture: string;
    startDate: string;
    endDate: string;
    impression: string;
};

export type VisitRecords = {
    [code: number]: VisitRecord;
};