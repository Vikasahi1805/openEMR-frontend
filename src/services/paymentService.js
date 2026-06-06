import { invoices, patients, payments } from "../data/mockData";
import { simulateRequest } from "./apiClient";

const today = new Date("2026-06-06");

const getStatus = (invoice, payment) => {
  if (invoice.status === "Cancelled") return "Cancelled";
  if (!payment && invoice.status === "Sent") return "Sent";
  if (!payment && new Date(invoice.dueDate) < today) return "Overdue";
  if (!payment) return "Unpaid";
  if (payment.amountReceived >= invoice.amount) return "Paid";
  if (payment.amountReceived < invoice.amount && new Date(invoice.dueDate) < today) return "Overdue";
  return "Partially Paid";
};

export async function getPayments(filters) {
  const rows = invoices
    .map((invoice) => {
      const patient = patients.find((entry) => entry.id === invoice.patientId);
      const payment = payments.find((entry) => entry.invoiceId === invoice.id);
      const amountReceived = payment?.amountReceived || 0;
      return {
        ...invoice,
        patientName: patient.name,
        insuranceCompany: patient.insuranceCompany,
        amountReceived,
        outstandingBalance: invoice.amount - amountReceived,
        etfNumber: payment?.etfNumber || invoice.etfNumber,
        paymentDate: payment?.paymentDate || "",
        status: getStatus(invoice, payment)
      };
    })
    .filter((row) => !filters.month || Number(row.invoiceMonth.split("-")[1]) === Number(filters.month))
    .filter((row) => !filters.insuranceCompany || row.insuranceCompany === filters.insuranceCompany)
    .filter((row) => !filters.status || row.status === filters.status);

  return simulateRequest(rows);
}
