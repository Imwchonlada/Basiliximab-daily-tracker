
export enum Ward {
    ICU = 'ICU',
    MEDICINE = 'Medicine',
    SURGERY = 'Surgery',
    PEDIATRICS = 'Pediatrics',
    TRANSPLANT = 'Transplant',
    OTHER = 'Other'
}

export enum DayOfTherapy {
    DAY_0 = 'Day 0',
    DAY_4 = 'Day 4'
}

export enum BillingStatus {
    PENDING = 'Pending',
    CONFIRMED = 'Confirmed Billed'
}

export interface DrugRecord {
    id: string;
    hn: string;
    patientName: string;
    ward: Ward;
    dayOfTherapy: DayOfTherapy;
    dateOfAdministration: string; // YYYY-MM-DD
    billingStatus: BillingStatus;
    pharmacistName: string;
    createdAt: string; // ISO 8601
    updatedAt: string; // ISO 8601
}

export type View = 'dashboard' | 'records' | 'add' | 'edit';
