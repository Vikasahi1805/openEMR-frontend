import { compulsoryComponents, patients, pricingRules, visits } from "../data/mockData";
import { simulateRequest } from "./apiClient";

const isDue = (frequency, month) => {
  if (frequency === "Monthly") return true;
  if (frequency === "Quarterly") return [3, 6, 9, 12].includes(Number(month));
  if (frequency === "Annually") return Number(month) === 1;
  return false;
};

const getPricingRule = (insuranceCompany) =>
  pricingRules.find((rule) => rule.insuranceCompany === insuranceCompany);

export async function getBillingDashboard(filters) {
  const rows = patients
    .map((patient) => {
      const monthlyVisits = visits.filter((visit) => {
        const visitDate = new Date(visit.date);
        return (
          visit.patientId === patient.id &&
          visitDate.getMonth() + 1 === Number(filters.month) &&
          visitDate.getFullYear() === Number(filters.year)
        );
      });

      if (!monthlyVisits.length) return null;

      const pricing = getPricingRule(patient.insuranceCompany);
      const sessionTotal = monthlyVisits.reduce((sum, visit) => {
        const rate = visit.sessionType === "Individual" ? pricing.individualRate : pricing.groupRate;
        return sum + rate * visit.quantity;
      }, 0);

      const autoCharges = compulsoryComponents
        .filter(
          (component) =>
            component.insuranceCompany === patient.insuranceCompany &&
            component.status === "Active" &&
            isDue(component.frequency, filters.month)
        )
        .reduce((sum, component) => sum + component.amount, 0);

      return {
        ...patient,
        totalVisits: monthlyVisits.length,
        individualCount: monthlyVisits.filter((visit) => visit.sessionType === "Individual").length,
        groupCount: monthlyVisits.filter((visit) => visit.sessionType === "Group").length,
        estimatedBillAmount: sessionTotal + autoCharges,
        invoiceStatus: monthlyVisits.length > 2 ? "Ready" : "Review",
        visits: monthlyVisits
      };
    })
    .filter(Boolean)
    .filter((row) => !filters.insuranceCompany || row.insuranceCompany === filters.insuranceCompany)
    .filter((row) => !filters.referralSource || row.referralSource === filters.referralSource)
    .filter((row) => !filters.sessionType || row.visits.some((visit) => visit.sessionType === filters.sessionType))
    .filter((row) => !filters.invoiceStatus || row.invoiceStatus === filters.invoiceStatus)
    .filter((row) =>
      [row.name, row.mrn, row.insuranceCompany, row.referralSource].join(" ").toLowerCase().includes(filters.search.toLowerCase())
    );

  return simulateRequest(rows);
}

export async function getInvoiceGenerationData(patientId, month, year) {
  const patient = patients.find((entry) => entry.id === patientId);
  const pricingRule = getPricingRule(patient.insuranceCompany);
  const sessionCharges = visits
    .filter((visit) => {
      const visitDate = new Date(visit.date);
      return visit.patientId === patientId && visitDate.getMonth() + 1 === Number(month) && visitDate.getFullYear() === Number(year);
    })
    .map((visit) => {
      const rate = visit.sessionType === "Individual" ? pricingRule.individualRate : pricingRule.groupRate;
      return { ...visit, rate, amount: rate * visit.quantity };
    });

  const components = compulsoryComponents
    .filter(
      (component) =>
        component.insuranceCompany === patient.insuranceCompany &&
        component.status === "Active" &&
        isDue(component.frequency, month)
    )
    .map((component) => ({
      ...component,
      appliedReason: `${component.frequency} recurring charge based on ${patient.insuranceCompany}`
    }));

  const sessionTotal = sessionCharges.reduce((sum, row) => sum + row.amount, 0);
  const componentTotal = components.reduce((sum, row) => sum + row.amount, 0);
  const tax = Number(((sessionTotal + componentTotal) * 0.05).toFixed(2));
  const discount = sessionTotal > 250 ? 12 : 0;

  return simulateRequest({
    patient,
    pricingRule,
    sessionCharges,
    components,
    summary: {
      totalVisits: sessionCharges.length,
      individualCount: sessionCharges.filter((row) => row.sessionType === "Individual").length,
      groupCount: sessionCharges.filter((row) => row.sessionType === "Group").length,
      sessionTotal,
      componentTotal,
      tax,
      discount,
      grandTotal: sessionTotal + componentTotal + tax - discount
    }
  });
}
