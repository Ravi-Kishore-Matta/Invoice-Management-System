import api from "../api";

export default function InvoiceForm() {
  const submitInvoice = async (e) => {
    e.preventDefault();

    await api.post("/invoices", {
      invoiceNumber: e.target.invoiceNumber.value,
      clientName: e.target.clientName.value,
      date: e.target.date.value,
      amount: e.target.amount.value,
      status: e.target.status.value
    });

    alert("Invoice Added");
    window.location.href = "/home";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <form
        onSubmit={submitInvoice}
        style={{
          backgroundColor: "#ffffff",
          padding: "30px",
          width: "380px",
          borderRadius: "12px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.12)"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#333"
          }}
        >
          Add Invoice
        </h2>

        <input
          name="invoiceNumber"
          placeholder="Invoice Number"
          required
          style={inputStyle}
        />

        <input
          name="clientName"
          placeholder="Client Name"
          required
          style={inputStyle}
        />

        <input
          type="date"
          name="date"
          required
          style={inputStyle}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          required
          style={inputStyle}
        />

        <select name="status" required style={inputStyle}>
          <option value="">Select Status</option>
          <option>Paid</option>
          <option>Unpaid</option>
          <option>Pending</option>
        </select>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            backgroundColor: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            cursor: "pointer"
          }}
        >
          Add Invoice
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "14px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px"
};
