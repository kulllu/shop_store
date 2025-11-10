import { useState } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setShop } from "../../redux/shopSlice";

export default function Login() {
  const [shopName, setShopName] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const dispatch = useDispatch(); // <-- Move useDispatch here, at the top level

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/shops");
      const shops = await res.json();
      console.log("Shops from API:", shops);

      const shop = shops.find(
        (s) => (s?.shop_name || "").toLowerCase() === shopName.toLowerCase()
      );

      if (shop) {
        // Store shop in Redux
        dispatch(setShop({ shopId: shop.shop_id, shopName: shop.shop_name }));

        // Store in localStorage
        localStorage.setItem("shopId", shop.shop_id);
        localStorage.setItem("shopName", shop.shop_name);

        router.push("/dashboard");
      } else {
        setError("Shop not found. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", alignItems: "center", justifyContent: "center",background:"red"}}>
      <form onSubmit={handleLogin} style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Enter shop name"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          style={{ padding: "8px", margin: "10px 0", width: "200px" }}
        />
        <br />
        <button type="submit" style={{ padding: "8px 12px" }}>Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}
