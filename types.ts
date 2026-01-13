
export interface Donor {
  receiptNo: string;
  name: string;
  mobile: string;
  amount: number;
  screenshotLink: string;
  date: string;
  status: 'Pending' | 'Approved';
}

export interface Bhajan {
  title: string;
  videoId: string;
  artist?: string;
}

export enum AppSection {
  HOME = 'HOME',
  DONATE = 'DONATE',
  LIST = 'LIST',
  MUSIC = 'MUSIC',
  RECEIPT = 'RECEIPT',
  SUPPORT = 'SUPPORT'
}
