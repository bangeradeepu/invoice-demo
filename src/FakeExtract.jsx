import { useState } from "react";

const demoInvoices = [
  {
    id: 1,
    name: "Invoice 1",
    img: "https://marketplace.canva.com/EAGCxMXySx4/1/0/1131w/canva-simple-minimalist-business-invoice-aBb_N6_4CUg.jpg",
    data: {
      vendor_name: "Deepesh Traders",
      gstno: "29ABCDE1234F1Z5",
      invoice_number: "INV-001",
      total: "12,500",
    },
  },
  {
    id: 2,
    name: "Invoice 2",
    img: "https://www.zoho.com/invoice/images/template-gallery/excel-invoice-template-1x.png",
    data: {
      vendor_name: "Sharma Hardware",
      gstno: "27PQRSX5678L1Z2",
      invoice_number: "INV-204",
      total: "8,420",
    },
  },
  {
    id: 3,
    name: "Invoice 3",
    img: "https://www.invoicesimple.com/wp-content/uploads/2024/08/navy-invoice-template-centered-en.jpg",
    data: {
      vendor_name: "Metro Supplies",
      gstno: "24LMNOP9999K1Z3",
      invoice_number: "INV-778",
      total: "22,310",
    },
  },
];

function FakeExtract() {
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState(null);

  const handleExtract = () => {
    if (!selected) return;

    setLoading(true);

    setTimeout(() => {
      setExtracted(selected.data);
      setLoading(false);
    }, 1500); // fake AI delay
  };

  return (
    <div className="container p-3">
      <h3>Invoice AI Demo</h3>
      <p>Select an invoice and extract data instantly.</p>

      {/* Invoice List */}
      <div className="d-flex gap-3 mb-4">
        {/* {demoInvoices.map((inv) => (
          <button
            key={inv.id}
            className="btn btn-outline-primary"
            onClick={() => {
              setSelected(inv);
              setExtracted(null);
            }}
          >
            {inv.name}
          </button>
        ))} */}
        {demoInvoices.map((inv) => (
          <div
            key={inv.id}
            className="btn btn-outline-dark"
            onClick={() => {
              setSelected(inv);
              setExtracted(null);
            }}
          >
            <img src={inv.img} alt="" style={{ width: 50 }} />
          </div>
        ))}
      </div>

      {/* Preview */}
      {selected && (
        <div className="mb-3">
          <img
            src={selected.img}
            alt="invoice"
            style={{
              width: "300px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          />
        </div>
      )}

      {/* Extract Button */}
      {selected && (
        <button className="btn btn-dark mb-3" onClick={handleExtract}>
          Extract with AI
        </button>
      )}

      {loading && <p>🔍 Extracting with AI...</p>}

      {/* Extracted Fields */}
      {extracted && (
        <div className="">
          <label className="form-label">Vendor Name</label>
          <input
            className="form-control mb-2"
            value={extracted.vendor_name}
            readOnly
          />

          <label className="form-label">GST Number</label>
          <input
            className="form-control mb-2"
            value={extracted.gstno}
            readOnly
          />

          <label className="form-label">Invoice Number</label>
          <input
            className="form-control mb-2"
            value={extracted.invoice_number}
            readOnly
          />

          <label className="form-label">Total Amount</label>
          <input className="form-control" value={extracted.total} readOnly />
          <p className="small text-muted mt-3">
            This is a sample demo of invoice data extraction.{" "}
            <a
              target="_blank"
              href="https://wa.me/919663794785?text=Hi,%20I%20saw%20your%20invoice%20data%20extraction%20demo%20and%20would%20like%20a%20full%20demo."
            >
              Contact us
            </a>{" "}
            for a full demo with customized fields tailored to your needs.
          </p>
        </div>
      )}
    </div>
  );
}

export default FakeExtract;
