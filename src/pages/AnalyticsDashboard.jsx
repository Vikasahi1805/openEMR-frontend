import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import FilterBar from "../components/common/FilterBar";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import SummaryCard from "../components/common/SummaryCard";
import { useAsync } from "../hooks/useAsync";
import { getAnalytics } from "../services/analyticsService";
import { currency } from "../utils/formatters";

const colors = ["#ea7a69", "#243247", "#f0b25f", "#d95c4f"];

function AnalyticsDashboard() {
  const { data, loading } = useAsync(() => getAnalytics(), []);

  if (loading) return <LoadingSkeleton rows={8} />;

  return (
    <div className="space-y-6">
      <FilterBar title="Analytics Dashboard" description="Monitor revenue, collections, overdue exposure, and payer mix." />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard title="Total Invoices" value={data.metrics.totalInvoices} />
        <SummaryCard title="Total Revenue" value={currency(data.metrics.totalRevenue)} />
        <SummaryCard title="Paid Revenue" value={currency(data.metrics.paidRevenue)} />
        <SummaryCard title="Outstanding Revenue" value={currency(data.metrics.outstandingRevenue)} />
        <SummaryCard title="Overdue Revenue" value={currency(data.metrics.overdueRevenue)} />
        <SummaryCard title="Active Patients" value={data.metrics.activePatients} />
        <SummaryCard title="Insurance Companies" value={data.metrics.insuranceCompanies} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel p-5">
          <h3 className="text-lg font-semibold text-slate-900">Monthly Revenue Trend</h3>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#243247" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <h3 className="text-lg font-semibold text-slate-900">Invoice Status Distribution</h3>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.statusDistribution} dataKey="value" nameKey="name" outerRadius={105} label>
                  {data.statusDistribution.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <h3 className="text-lg font-semibold text-slate-900">Revenue by Insurance Company</h3>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.insuranceRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#ea7a69" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <h3 className="text-lg font-semibold text-slate-900">Payment Collection Trend</h3>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.paymentTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="collected" stroke="#ea7a69" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
