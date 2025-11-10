import { useRouter } from "next/router";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      background: "#2c3e50",
      color: "white"
    }}>
      <div style={{ display: "flex", gap: "20px" }}>
        <span 
          style={{ cursor: "pointer" }} 
          onClick={() => router.push("/dashboard")}
        >
          Dashboard
        </span>
        <span 
          style={{ cursor: "pointer" }} 
          onClick={() => router.push("/sales-analytics")}
        >
          Sales Analytics
        </span>
        <span 
          style={{ cursor: "pointer" }} 
          onClick={() => router.push("/price-analytics")}
        >
          Price Analytics
        </span>
      </div>

      <button 
        onClick={handleLogout}
        style={{ padding: "6px 12px", background: "#e74c3c", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
      >
        Logout
      </button>
    </nav>
  );
}
