
export interface Registration {
  id: number;
  studentName: string;
  class: string;
  section: string;
  studentPhone: string;
  guardianPhone: string;
  registrationDate: string;
  status: 'Pending' | 'Confirmed';
}
