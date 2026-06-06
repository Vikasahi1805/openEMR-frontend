import { compulsoryComponents, invoices, patients, payments, pricingRules, visits } from "../data/mockData";
import { simulateRequest } from "./apiClient";

const vendorProfile = {
  organization: "Applied Behavioral Sciences, LCSW, PC",
  organizationShort: "Applied Behavioral Sciences, LLC, PC",
  address1: "7105 3rd Ave",
  address2: "Suite 423",
  cityStateZip: "Brooklyn, New York 11209",
  country: "United States",
  phone: "+1 718-871-4593",
  email: "info@absbehavioralhealth.com",
  vendorNo: "0003141380"
};

const billToMap = {
  "ABC Insurance": {
    name: "Child Protection Services, NYC Administration of Children's Services",
    email: "claims@abc-insurance.example",
    preparedFor: "CPS Jenn Johnson"
  },
  "Blue Horizon Health": {
    name: "Blue Horizon Behavioral Claims",
    email: "billing@bluehorizon.example",
    preparedFor: "Case Manager Laura Jenkins"
  },
  "Summit Care": {
    name: "Summit Care Payer Relations",
    email: "remittance@summitcare.example",
    preparedFor: "Summit Intake Coordination"
  }
};

export async function getInvoiceHistory(filters) {
  const rows = invoices
    .map((invoice) => {
      const patient = patients.find((entry) => entry.id === invoice.patientId);
      return {
        ...invoice,
        patientName: patient.name,
        insuranceCompany: patient.insuranceCompany
      };
    })
    .filter((row) => !filters.month || Number(row.invoiceMonth.split("-")[1]) === Number(filters.month))
    .filter((row) => !filters.year || Number(row.invoiceMonth.split("-")[0]) === Number(filters.year))
    .filter((row) => !filters.status || row.status === filters.status)
    .filter((row) => !filters.insuranceCompany || row.insuranceCompany === filters.insuranceCompany)
    .filter((row) => [row.id, row.patientName, row.insuranceCompany].join(" ").toLowerCase().includes(filters.search.toLowerCase()));

  return simulateRequest(rows);
}

export async function getInvoiceDetails(invoiceId) {
  const invoice = invoices.find((entry) => entry.id === invoiceId) || invoices[0];
  const patient = patients.find((entry) => entry.id === invoice.patientId);
  const payment = payments.find((entry) => entry.invoiceId === invoice.id);
  const pricingRule = pricingRules.find((entry) => entry.insuranceCompany === patient.insuranceCompany);
  const visitRows = visits.filter((visit) => visit.patientId === patient.id && visit.date.startsWith(invoice.invoiceMonth));
  const componentRows = compulsoryComponents.filter((component) => component.insuranceCompany === patient.insuranceCompany);
  const billTo = billToMap[patient.insuranceCompany];

  const sessionLineMap = new Map();
  visitRows.forEach((visit) => {
    const rate = visit.sessionType === "Individual" ? pricingRule.individualRate : pricingRule.groupRate;
    const label = visit.sessionType === "Individual" ? visit.therapy : `${visit.therapy} Group Session`;
    if (!sessionLineMap.has(label)) {
      sessionLineMap.set(label, { description: label, qty: 0, unitPrice: rate, amount: 0 });
    }
    const current = sessionLineMap.get(label);
    current.qty += visit.quantity;
    current.amount += rate * visit.quantity;
  });

  const lineItems = [
    ...Array.from(sessionLineMap.values()),
    ...componentRows.map((component) => ({
      description: component.componentName,
      qty: 1,
      unitPrice: component.amount,
      amount: component.amount
    }))
  ];

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);

  return simulateRequest({
    invoice,
    patient,
    payment,
    pricingRule,
    visitRows,
    componentRows,
    vendorProfile,
    billTo,
    lineItems,
    subtotal,
    total: subtotal,
    amountDue: Math.max(subtotal - (payment?.amountReceived || 0), 0),
    serviceNote: `Therapy services accessed in ${new Date(`${invoice.invoiceMonth}-01`).toLocaleString("en-US", {
      month: "long",
      year: "numeric"
    })}`
  });
}
