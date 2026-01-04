import { useEffect, useState } from "react";
import api from "../api";

export default function Home() {
  const [invoices, setInvoices] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    const res = await api.get("/invoices");
    setInvoices(res.data);
  };

  const deleteInvoice = async (id) => {
    await api.delete(`/invoices/${id}`);
    loadInvoices();
  };

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh"
      }}
    >
      <h2 style={{ marginBottom: "20px", color: "#333" }}>
        Invoice Dashboard
      </h2>

      {/* Filter */}
      <select
        onChange={(e) => setFilter(e.target.value)}
        style={{
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginBottom: "20px"
        }}
      >
        <option value="">All</option>
        <option value="Paid">Paid</option>
        <option value="Unpaid">Unpaid</option>
        <option value="Pending">Pending</option>
      </select>

      {/* Invoice Cards */}
      {invoices
        .filter((i) => (filter ? i.status === filter : true))
        .map((inv) => (
          <div
            key={inv._id}
            style={{
              backgroundColor: "#fff",
              padding: "16px 20px",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              marginBottom: "15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start"
            }}
          >
            <div>
              <p><b>Invoice:</b> {inv.invoiceNumber}</p>
              <p><b>Client:</b> {inv.clientName}</p>
              <p><b>Date:</b> {inv.date}</p>
              <p><b>Amount:</b> ₹{inv.amount}</p>
              <p>
                <b>Status:</b>{" "}
                <span
                  style={{
                    color:
                      inv.status === "Paid"
                        ? "green"
                        : inv.status === "Pending"
                        ? "#ff9800"
                        : "red",
                    fontWeight: "600"
                  }}
                >
                  {inv.status}
                </span>
              </p>
            </div>

            <button
              onClick={() => deleteInvoice(inv._id)}
              style={{
                backgroundColor: "#ff5252",
                border: "none",
                color: "#fff",
                padding: "6px 14px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "13px",
                width: "auto",
                height: "fit-content",
                alignSelf: "flex-start"
              }}
            >
              Delete
            </button>
          </div>
        ))}
    </div>
  );
}
