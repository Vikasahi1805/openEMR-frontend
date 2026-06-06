export const patients = [
  {
    id: "P001",
    name: "Eliorah Finkelson",
    mrn: "112",
    dob: "1999-08-10",
    insuranceCompany: "ABC Insurance",
    referralSource: "Applied Behavior Clinic",
    dateJoined: "2026-01-10"
  },
  {
    id: "P002",
    name: "Ricki Goldburg",
    mrn: "108",
    dob: "1994-11-18",
    insuranceCompany: "Blue Horizon Health",
    referralSource: "City Pediatric Group",
    dateJoined: "2025-12-08"
  },
  {
    id: "P003",
    name: "JJ Test",
    mrn: "47",
    dob: "2002-03-29",
    insuranceCompany: "Summit Care",
    referralSource: "Neuro Rehab Clinic",
    dateJoined: "2026-02-01"
  },
  {
    id: "P004",
    name: "Nina Alvarez",
    mrn: "596",
    dob: "1989-05-07",
    insuranceCompany: "ABC Insurance",
    referralSource: "Pain Recovery Partners",
    dateJoined: "2025-11-20"
  },
  {
    id: "P005",
    name: "Samuel Reed",
    mrn: "233",
    dob: "1978-02-22",
    insuranceCompany: "Blue Horizon Health",
    referralSource: "Orthopedic Centre",
    dateJoined: "2026-03-16"
  }
];

export const visits = [
  { patientId: "P001", date: "2026-05-05", therapy: "Speech Therapy", sessionType: "Individual", duration: 60, quantity: 1 },
  { patientId: "P001", date: "2026-05-13", therapy: "Speech Therapy", sessionType: "Group", duration: 45, quantity: 1 },
  { patientId: "P001", date: "2026-05-27", therapy: "Behavioral Therapy", sessionType: "Individual", duration: 60, quantity: 1 },
  { patientId: "P002", date: "2026-05-04", therapy: "Physical Therapy", sessionType: "Individual", duration: 60, quantity: 1 },
  { patientId: "P002", date: "2026-05-24", therapy: "Physical Therapy", sessionType: "Group", duration: 45, quantity: 1 },
  { patientId: "P003", date: "2026-05-17", therapy: "Group Therapy", sessionType: "Group", duration: 60, quantity: 1 },
  { patientId: "P004", date: "2026-05-06", therapy: "Occupational Therapy", sessionType: "Individual", duration: 60, quantity: 1 },
  { patientId: "P004", date: "2026-05-18", therapy: "Occupational Therapy", sessionType: "Individual", duration: 60, quantity: 1 },
  { patientId: "P005", date: "2026-05-02", therapy: "Speech Therapy", sessionType: "Individual", duration: 60, quantity: 1 },
  { patientId: "P005", date: "2026-05-29", therapy: "Speech Therapy", sessionType: "Individual", duration: 60, quantity: 1 }
];

export const pricingRules = [
  { id: "PR1", insuranceCompany: "ABC Insurance", effectiveDate: "2026-01-01", individualRate: 100, groupRate: 55, status: "Active", notes: "General therapy rate card" },
  { id: "PR2", insuranceCompany: "Blue Horizon Health", effectiveDate: "2026-01-01", individualRate: 110, groupRate: 65, status: "Active", notes: "Blue Horizon pricing" },
  { id: "PR3", insuranceCompany: "Summit Care", effectiveDate: "2026-01-01", individualRate: 96, groupRate: 58, status: "Active", notes: "Summit outpatient tariff" }
];

export const compulsoryComponents = [
  { id: "CC1", componentName: "Administration Fee", insuranceCompany: "ABC Insurance", amount: 40, frequency: "Monthly", effectiveDate: "2026-01-01", status: "Active", description: "Recurring admin charge" },
  { id: "CC2", componentName: "Documentation Fee", insuranceCompany: "Blue Horizon Health", amount: 32, frequency: "Monthly", effectiveDate: "2026-01-01", status: "Active", description: "Recurring documentation charge" },
  { id: "CC3", componentName: "Case Review Fee", insuranceCompany: "Summit Care", amount: 55, frequency: "Quarterly", effectiveDate: "2026-01-01", status: "Active", description: "Quarterly review fee" },
  { id: "CC4", componentName: "Assessment Fee", insuranceCompany: "ABC Insurance", amount: 72, frequency: "Annually", effectiveDate: "2026-01-01", status: "Active", description: "Annual assessment fee" }
];

export const invoices = [
  { id: "INV-2026-0501", patientId: "P001", invoiceMonth: "2026-05", invoiceDate: "2026-05-31", amount: 312, etfNumber: "ETF-987654321", paymentDate: "2026-06-03", status: "Paid", dueDate: "2026-06-10" },
  { id: "INV-2026-0502", patientId: "P002", invoiceMonth: "2026-05", invoiceDate: "2026-05-31", amount: 207, etfNumber: "", paymentDate: "", status: "Sent", dueDate: "2026-06-10" },
  { id: "INV-2026-0503", patientId: "P003", invoiceMonth: "2026-05", invoiceDate: "2026-05-31", amount: 113, etfNumber: "ETF-123450001", paymentDate: "2026-06-05", status: "Partially Paid", dueDate: "2026-06-10" },
  { id: "INV-2026-0504", patientId: "P004", invoiceMonth: "2026-05", invoiceDate: "2026-05-31", amount: 255, etfNumber: "", paymentDate: "", status: "Overdue", dueDate: "2026-06-05" }
];

export const payments = [
  { id: "PAY1", invoiceId: "INV-2026-0501", amountReceived: 312, etfNumber: "ETF-987654321", paymentDate: "2026-06-03", paymentMonth: "2026-06", coverageStart: "2026-05-01", coverageEnd: "2026-05-31", remarks: "Paid in full" },
  { id: "PAY2", invoiceId: "INV-2026-0503", amountReceived: 60, etfNumber: "ETF-123450001", paymentDate: "2026-06-05", paymentMonth: "2026-06", coverageStart: "2026-05-01", coverageEnd: "2026-05-31", remarks: "Partial remittance" }
];
