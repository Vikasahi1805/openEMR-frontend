import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import AnalyticsDashboard from "../pages/AnalyticsDashboard";
import BillingDashboard from "../pages/BillingDashboard";
import CompulsoryComponents from "../pages/CompulsoryComponents";
import InvoiceDetails from "../pages/InvoiceDetails";
import InvoiceGeneration from "../pages/InvoiceGeneration";
import InvoiceHistory from "../pages/InvoiceHistory";
import PaymentManagement from "../pages/PaymentManagement";
import ReferralPricing from "../pages/ReferralPricing";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<BillingDashboard />} />
        <Route path="/billing/invoice/:patientId/:month" element={<InvoiceGeneration />} />
        <Route path="/billing/invoice-history" element={<InvoiceHistory />} />
        <Route path="/billing/payments" element={<PaymentManagement />} />
        <Route path="/billing/pricing" element={<ReferralPricing />} />
        <Route path="/billing/components" element={<CompulsoryComponents />} />
        <Route path="/billing/invoice-details/:invoiceId" element={<InvoiceDetails />} />
        <Route path="/billing/analytics" element={<AnalyticsDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
