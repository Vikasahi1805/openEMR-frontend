import { invoices, patients, payments, pricingRules } from "../data/mockData";
import { simulateRequest } from "./apiClient";

export async function getAnalytics() {
  const totalRevenue = invoices.reduce((sum, row) => sum + row.amount, 0);
  const paidRevenue = payments.reduce((sum, row) => sum + row.amountReceived, 0);
  const overdueRevenue = invoices.filter((row) => row.status === "Overdue").reduce((sum, row) => sum + row.amount, 0);

  return simulateRequest({
    metrics: {
      totalInvoices: invoices.length,
      totalRevenue,
      paidRevenue,
      outstandingRevenue: totalRevenue - paidRevenue,
      overdueRevenue,
      activePatients: patients.length,
      insuranceCompanies: pricingRules.length
    },
    monthlyRevenue: [
      { month: "Jan", revenue: 420 },
      { month: "Feb", revenue: 520 },
      { month: "Mar", revenue: 660 },
      { month: "Apr", revenue: 740 },
      { month: "May", revenue: totalRevenue }
    ],
    statusDistribution: [
      { name: "Paid", value: 1 },
      { name: "Sent", value: 1 },
      { name: "Partially Paid", value: 1 },
      { name: "Overdue", value: 1 }
    ],
    insuranceRevenue: [
      { name: "ABC Insurance", revenue: 567 },
      { name: "Blue Horizon", revenue: 207 },
      { name: "Summit Care", revenue: 113 }
    ],
    paymentTrend: [
      { month: "Jan", collected: 210 },
      { month: "Feb", collected: 300 },
      { month: "Mar", collected: 410 },
      { month: "Apr", collected: 470 },
      { month: "May", collected: paidRevenue }
    ]
  });
}
