"use client";

export default function HomePage() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
        textAlign: "center",
        gap: "1rem",
      }}
    >
      <h2>Welcome to the Products Catalog</h2>
      <p>Explore our amazing products</p>
      <a className="view-btn" href="/products">
        View Products
      </a>
      <style jsx>{`
        .view-btn {
          padding: 0.6rem 1.2rem;
          background: #1c1c1c;
          color: #e0e0e0;
          border-radius: 6px;
          transition: background 0.2s;
        }
        .view-btn:hover {
          background: #333;
        }
      `}</style>
    </div>
  );
}
