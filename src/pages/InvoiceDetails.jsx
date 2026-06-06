import { Mail, Pencil, Plus, Printer, Save, Trash2, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import EmptyState from "../components/common/EmptyState";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import StatusBadge from "../components/common/StatusBadge";
import { useApp } from "../context/AppContext";
import { useAsync } from "../hooks/useAsync";
import { getInvoiceDetails } from "../services/invoiceService";
import { currency, formatDate } from "../utils/formatters";

function InvoiceDetails() {
  const { invoiceId } = useParams();
  const { showToast } = useApp();
  const { data, loading } = useAsync(() => getInvoiceDetails(invoiceId), [invoiceId]);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    if (!data) return;
    setDraft({
      invoiceNumber: data.invoice.id,
      dueDate: data.invoice.dueDate,
      preparedFor: data.billTo.preparedFor,
      patientName: data.patient.name,
      programLine1: data.patient.referralSource,
      programLine2: data.patient.insuranceCompany,
      vendorOrganization: data.vendorProfile.organization,
      vendorShort: data.vendorProfile.organizationShort,
      vendorAddress1: data.vendorProfile.address1,
      vendorAddress2: data.vendorProfile.address2,
      vendorCityStateZip: data.vendorProfile.cityStateZip,
      vendorCountry: data.vendorProfile.country,
      vendorPhone: data.vendorProfile.phone,
      vendorEmail: data.vendorProfile.email,
      vendorNo: data.vendorProfile.vendorNo,
      billToName: data.billTo.name,
      billToEmail: data.billTo.email,
      serviceNote: data.serviceNote,
      visitDates: data.visitRows.map((visit) => visit.date),
      lineItems: data.lineItems.map((item) => ({ ...item })),
      status: data.invoice.status,
      etfNumber: data.payment?.etfNumber || "Pending"
    });
    setIsEditing(false);
  }, [data]);

  const updateDraft = (key, value) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const updateLineItem = (index, key, value) => {
    setDraft((current) => ({
      ...current,
      lineItems: current.lineItems.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              [key]: key === "description" ? value : Number(value || 0)
            }
          : item
      )
    }));
  };

  const addLineItem = () => {
    setDraft((current) => ({
      ...current,
      lineItems: [...current.lineItems, { description: "Custom Charge", qty: 1, unitPrice: 0, amount: 0 }]
    }));
  };

  const removeLineItem = (index) => {
    setDraft((current) => ({
      ...current,
      lineItems: current.lineItems.filter((_, itemIndex) => itemIndex !== index)
    }));
  };

  const computed = useMemo(() => {
    if (!draft) {
      return { normalizedLineItems: [], subtotal: 0, total: 0, amountDue: 0 };
    }

    const normalizedLineItems = draft.lineItems.map((item) => ({
      ...item,
      amount: Number(item.qty || 0) * Number(item.unitPrice || 0)
    }));
    const subtotal = normalizedLineItems.reduce((sum, item) => sum + item.amount, 0);
    return {
      normalizedLineItems,
      subtotal,
      total: subtotal,
      amountDue: subtotal
    };
  }, [draft]);

  if (loading) return <LoadingSkeleton rows={8} />;
  if (!data) return <EmptyState title="Invoice not found" description="The requested invoice could not be loaded." />;

  if (!draft) return <LoadingSkeleton rows={8} />;

  const invoiceSubject = `ABS INVOICE - ${new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric"
  }).format(new Date(`${data.invoice.invoiceMonth}-01`))} for ${draft.patientName}`;

  const sendInvoiceEmail = () => {
    const recipient = (draft.billToEmail || data.billTo.email || "").trim();

    if (!recipient) {
      showToast("No bill-to email address is available for this invoice.", "warning");
      return;
    }

    const body = [
      `Please find the invoice ${draft.invoiceNumber} for ${draft.patientName}.`,
      "",
      `Amount due: ${currency(computed.amountDue)}`,
      `Due date: ${formatDate(draft.dueDate)}`
    ].join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipient
    )}&su=${encodeURIComponent(invoiceSubject)}&body=${encodeURIComponent(body)}`;

    const popup = window.open(gmailUrl, "_blank", "noopener,noreferrer");

    if (!popup) {
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(invoiceSubject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast(`Gmail popup was blocked. Falling back to your default mail app for ${recipient}.`, "warning");
      return;
    }

    showToast(`Opening Gmail draft for ${recipient}.`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Invoice Preview</h2>
          <StatusBadge status={draft.status} />
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          {isEditing ? (
            <>
              <button
                className="btn-secondary"
                onClick={() => {
                  setDraft({
                    invoiceNumber: data.invoice.id,
                    dueDate: data.invoice.dueDate,
                    preparedFor: data.billTo.preparedFor,
                    patientName: data.patient.name,
                    programLine1: data.patient.referralSource,
                    programLine2: data.patient.insuranceCompany,
                    vendorOrganization: data.vendorProfile.organization,
                    vendorShort: data.vendorProfile.organizationShort,
                    vendorAddress1: data.vendorProfile.address1,
                    vendorAddress2: data.vendorProfile.address2,
                    vendorCityStateZip: data.vendorProfile.cityStateZip,
                    vendorCountry: data.vendorProfile.country,
                    vendorPhone: data.vendorProfile.phone,
                    vendorEmail: data.vendorProfile.email,
                    vendorNo: data.vendorProfile.vendorNo,
                    billToName: data.billTo.name,
                    billToEmail: data.billTo.email,
                    serviceNote: data.serviceNote,
                    visitDates: data.visitRows.map((visit) => visit.date),
                    lineItems: data.lineItems.map((item) => ({ ...item })),
                    status: data.invoice.status,
                    etfNumber: data.payment?.etfNumber || "Pending"
                  });
                  setIsEditing(false);
                }}
              >
                <XCircle className="h-4 w-4" />
                Cancel
              </button>
              <button
                className="btn-primary"
                onClick={() => {
                  setDraft((current) => ({ ...current, lineItems: computed.normalizedLineItems }));
                  setIsEditing(false);
                  showToast("Invoice draft updated.");
                }}
              >
                <Save className="h-4 w-4" />
                Save Changes
              </button>
            </>
          ) : (
            <button className="btn-secondary" onClick={() => setIsEditing(true)}>
              <Pencil className="h-4 w-4" />
              Edit Invoice
            </button>
          )}
          <button className="btn-primary" onClick={sendInvoiceEmail}>
            <Mail className="h-4 w-4" />
            Send Invoice
          </button>
          <button className="btn-secondary" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print Invoice
          </button>
        </div>
      </div>

      <div className="invoice-page mx-auto max-w-5xl">
        <div className="invoice-meta">
          <div>
            <p className="invoice-page-number">Page 1 of 1</p>
            <h1 className="invoice-title">Invoice</h1>
            <p className="invoice-subtitle">
              Invoice number{" "}
              {isEditing ? (
                <input className="invoice-input inline-block min-w-56" value={draft.invoiceNumber} onChange={(event) => updateDraft("invoiceNumber", event.target.value)} />
              ) : (
                draft.invoiceNumber
              )}
            </p>
            <p className="invoice-subtitle">
              Date due{" "}
              {isEditing ? (
                <input className="invoice-input inline-block" type="date" value={draft.dueDate} onChange={(event) => updateDraft("dueDate", event.target.value)} />
              ) : (
                formatDate(draft.dueDate)
              )}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.15fr,0.85fr]">
          <section className="space-y-5">
            <div>
              <p className="invoice-label">Prepared for</p>
              {isEditing ? (
                <div className="space-y-2">
                  <input className="invoice-input w-full" value={draft.preparedFor} onChange={(event) => updateDraft("preparedFor", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.patientName} onChange={(event) => updateDraft("patientName", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.programLine1} onChange={(event) => updateDraft("programLine1", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.programLine2} onChange={(event) => updateDraft("programLine2", event.target.value)} />
                </div>
              ) : (
                <>
                  <p className="invoice-body">{draft.preparedFor}</p>
                  <p className="invoice-body">Patient&apos;s name {draft.patientName}</p>
                  <p className="invoice-body">{draft.programLine1}</p>
                  <p className="invoice-body">{draft.programLine2}</p>
                </>
              )}
            </div>

            <div>
              {isEditing ? (
                <div className="space-y-2">
                  <input className="invoice-input w-full" value={draft.vendorOrganization} onChange={(event) => updateDraft("vendorOrganization", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.vendorAddress1} onChange={(event) => updateDraft("vendorAddress1", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.vendorAddress2} onChange={(event) => updateDraft("vendorAddress2", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.vendorCityStateZip} onChange={(event) => updateDraft("vendorCityStateZip", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.vendorCountry} onChange={(event) => updateDraft("vendorCountry", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.vendorPhone} onChange={(event) => updateDraft("vendorPhone", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.vendorEmail} onChange={(event) => updateDraft("vendorEmail", event.target.value)} />
                </div>
              ) : (
                <>
                  <p className="invoice-body font-semibold">{draft.vendorOrganization}</p>
                  <p className="invoice-body">{draft.vendorAddress1}</p>
                  <p className="invoice-body">{draft.vendorAddress2}</p>
                  <p className="invoice-body">{draft.vendorCityStateZip}</p>
                  <p className="invoice-body">{draft.vendorCountry}</p>
                  <p className="invoice-body">{draft.vendorPhone}</p>
                  <p className="invoice-body">{draft.vendorEmail}</p>
                </>
              )}
            </div>

            <div>
              <p className="invoice-label">Bill to</p>
              {isEditing ? (
                <div className="space-y-2">
                  <input className="invoice-input w-full" value={draft.billToName} onChange={(event) => updateDraft("billToName", event.target.value)} />
                  <input className="invoice-input w-full" value={draft.billToEmail} onChange={(event) => updateDraft("billToEmail", event.target.value)} />
                </div>
              ) : (
                <>
                  <p className="invoice-body">{draft.billToName}</p>
                  <p className="invoice-body">{draft.billToEmail}</p>
                </>
              )}
            </div>
          </section>

          <section className="space-y-5">
            <div className="invoice-amount-box">
              <p className="invoice-amount">
                {currency(computed.amountDue)} USD due {formatDate(draft.dueDate)}
              </p>
              <button className="btn-primary mt-4 print:hidden">Pay online</button>
            </div>

            <div className="invoice-info-card">
              <p className="invoice-body">
                <span className="font-semibold">CLIENT:</span>{" "}
                {isEditing ? (
                  <input className="invoice-input inline-block min-w-56" value={draft.patientName} onChange={(event) => updateDraft("patientName", event.target.value)} />
                ) : (
                  draft.patientName
                )}
              </p>
              {isEditing ? (
                <textarea className="invoice-input mt-3 min-h-24 w-full" value={draft.serviceNote} onChange={(event) => updateDraft("serviceNote", event.target.value)} />
              ) : (
                <p className="invoice-body mt-2">{draft.serviceNote}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {draft.visitDates.map((visitDate, index) =>
                  isEditing ? (
                    <input
                      key={index}
                      className="invoice-input"
                      type="date"
                      value={visitDate}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          visitDates: current.visitDates.map((value, valueIndex) => (valueIndex === index ? event.target.value : value))
                        }))
                      }
                    />
                  ) : (
                    <span key={index} className="invoice-date-chip">
                      {new Intl.DateTimeFormat("en-US").format(new Date(visitDate))}
                    </span>
                  )
                )}
              </div>
            </div>
          </section>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Description</th>
                <th className="text-right">Qty</th>
                <th className="text-right">Unit price</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {computed.normalizedLineItems.map((item, index) => (
                <tr key={`${item.description}-${index}`}>
                  <td>
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <input className="invoice-input w-full" value={draft.lineItems[index].description} onChange={(event) => updateLineItem(index, "description", event.target.value)} />
                        <button className="btn-secondary px-2 py-2" onClick={() => removeLineItem(index)}>
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      item.description
                    )}
                  </td>
                  <td className="text-right">
                    {isEditing ? (
                      <input className="invoice-input ml-auto w-20 text-right" type="number" value={draft.lineItems[index].qty} onChange={(event) => updateLineItem(index, "qty", event.target.value)} />
                    ) : (
                      item.qty
                    )}
                  </td>
                  <td className="text-right">
                    {isEditing ? (
                      <input className="invoice-input ml-auto w-28 text-right" type="number" step="0.01" value={draft.lineItems[index].unitPrice} onChange={(event) => updateLineItem(index, "unitPrice", event.target.value)} />
                    ) : (
                      currency(item.unitPrice)
                    )}
                  </td>
                  <td className="text-right">{currency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {isEditing ? (
          <div className="mt-3 print:hidden">
            <button className="btn-secondary" onClick={addLineItem}>
              <Plus className="h-4 w-4" />
              Add Line Item
            </button>
          </div>
        ) : null}

        <div className="mt-6 ml-auto max-w-sm space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Subtotal</span>
            <span>{currency(computed.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold">
            <span>Total</span>
            <span>{currency(computed.total)}</span>
          </div>
          <div className="invoice-due-row">
            <span>Amount due</span>
            <span>{currency(computed.amountDue)} USD</span>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-600">
          {isEditing ? (
            <div className="space-y-2">
              <input className="invoice-input w-full" value={draft.vendorShort} onChange={(event) => updateDraft("vendorShort", event.target.value)} />
              <input className="invoice-input w-full" value={draft.vendorNo} onChange={(event) => updateDraft("vendorNo", event.target.value)} />
              <input className="invoice-input w-full" value={draft.etfNumber} onChange={(event) => updateDraft("etfNumber", event.target.value)} />
            </div>
          ) : (
            <>
              <p>{draft.vendorShort}</p>
              <p>NYC Vendor #{draft.vendorNo}</p>
              <p>ETF No.: {draft.etfNumber}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetails;
