export interface TestMaster {
  id?: number;
  testName: string;
  testCode: string;
  sampleType: string;
  normalRange?: string;
  price: number;
}

export interface TestOrder {
  id?: number;
  orderNumber?: string;
  patientName: string;
  phone: string;
  testId: number;
  testName?: string;
  testCode?: string;
  sampleType?: string;
  orderDate?: string;
  status?: string;
}

export interface TestResult {
  id?: number;
  orderId: number;
  orderNumber?: string;
  patientName?: string;
  testName?: string;
  resultValue: string;
  technicianNotes?: string;
  status?: string;
  enteredAt?: string;
}
