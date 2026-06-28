// ══════════════════════════════════════════════════════════════════════════════
// TYPES — تایپ‌های TypeScript
// ══════════════════════════════════════════════════════════════════════════════

export interface NoteRow {
  name: string;
  value: number;
  bundles: string;
  count: string;
}

export interface FundData {
  healthy: NoteRow[];
  iran: NoteRow[];
  worn: NoteRow[];
  torn: { rial: string };
  nickel: { rial: string };
}

export interface DailyData {
  received: string;
  paid: string;
}

export interface ChequeRecord {
  id: number;
  type: "enter" | "exit";
  nationalId: string;
  name: string;
  account: string;
  serial: string;
  sizeKey: string;
  sizeLabel: string;
  date: string;
}

export interface ChequeData {
  s10: ChequeRecord[];
  s25: ChequeRecord[];
  s50: ChequeRecord[];
  s100: ChequeRecord[];
}

export interface SafteJeld {
  id: number;
  serialStart: string;
  serialEnd: string;
  total: number;
  used: number;
  date: string;
}

export interface SafteRow {
  id: number;
  label: string;
  value: number;
  stock: number;
  jeldList: SafteJeld[];
  activeJeldId: number | null;
}

export interface SafteType {
  id: number;
  label: string;
  value: number;
}

export interface Settings {
  logo: string;
  branchName: string;
  branchCode: string;
  operatorName: string;
  bankName: string;
  printHeader: string;
  printFooter: string;
  customNotes: { name: string; value: number }[];
  customIranChecks: { name: string; value: number }[];
  stampFeeTazmin: string;
  stampFeeBeinBank: string;
  stampFee10: string;
  stampFee25: string;
  stampFee50: string;
  stampFee100: string;
  chequeIssueFee10: string;
  chequeIssueFee25: string;
  chequeIssueFee50: string;
  chequeIssueFee100: string;
  safteCommission: string;
}

export type Page =
  | "home"
  | "fund"
  | "cheque"
  | "safte"
  | "bonds"
  | "cards"
  | "settings"
  | "khazane"
  | "forms"
  | "requests"
  | "sanad"
  | "circulars"
  | "accounting"
  | "situation"
  | "chakavak"
  | "customers";

export interface Customer {
  id: number;
  nationalId: string;
  name: string;
  fatherName: string;
  birthDate: string;
  gender: string;
  job: string;
  jobAddress: string;
  phone: string;
  mobile: string;
  address: string;
  postalCode: string;
  accountNo: string;
  note: string;
  createdAt: string;
}
