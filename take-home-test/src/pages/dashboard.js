import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/navbar";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { setProducts, addProduct } from "../../redux/productsSlice";
import { setSales, addSale } from "../../redux/salesSlice";

export default function Dashboard() {
  const router = useRouter();
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products);
  const sales = useSelector((state) => state.sales);

  const [shopId, setShopId] = useState(null);
  const [shopName, setShopName] = useState("");

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [saleQuantity, setSaleQuantity] = useState("");

  useEffect(() => {
    const id = localStorage.getItem("shopId");
    const name = localStorage.getItem("shopName");

    if (!id) {
      router.push("/");
      return;
    }

    setShopId(id);
    setShopName(name);

    fetchProducts(id);
    fetchSales(id);
  }, []);

  const fetchProducts = async (id) => {
    const res = await fetch(`/api/products?shopId=${id}`);
    const data = await res.json();
    dispatch(setProducts(Array.isArray(data) ? data : []));
  };

  const fetchSales = async (id) => {
    const res = await fetch(`/api/getSales?shopId=${id}`);
    const data = await res.json();
    dispatch(setSales(Array.isArray(data) ? data : []));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/addProduct", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shopId, name: newName, price: newPrice }),
    });

    const data = await res.json();
    if (!data.error) {
      dispatch(addProduct(data));
      setNewName("");
      setNewPrice("");
    } else {
      alert(data.error);
    }
  };

  const handleRecordSale = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/addSale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shopId, productId: selectedProduct, quantity: saleQuantity }),
    });

    const data = await res.json();
    if (!data.error) {
      alert("Sale recorded!");
      dispatch(addSale(data));
      setSelectedProduct("");
      setSaleQuantity("");
    } else {
      alert(data.error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  return (
    <div>
       <Navbar />
    <div style={{padding:"20px"}}>
     
      <h1>Welcome, {shopName}</h1>

      <h2 style={{ marginTop: "30px" }}>Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.id}`}>{p.name}</Link> — ${p.price}
          </li>
        ))}
      </ul>

      <form
        onSubmit={handleAddProduct}
        style={{ marginTop: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px", width: "300px" }}
      >
        <h3>Add Product</h3>
        <input type="text" placeholder="Product name" value={newName} onChange={(e) => setNewName(e.target.value)} required style={{ display: "block", margin: "8px 0", padding: "6px", width: "100%" }} />
        <input type="number" placeholder="Price" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} required style={{ display: "block", margin: "8px 0", padding: "6px", width: "100%" }} />
        <button type="submit" style={{ padding: "8px 12px", marginTop: "10px" }}>Add Product</button>
      </form>

      <form onSubmit={handleRecordSale} style={{ marginTop: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px", width: "300px" }}>
        <h3>Record Sale</h3>
        <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)} required style={{ display: "block", margin: "8px 0", padding: "6px", width: "100%" }}>
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <input type="number" placeholder="Quantity" value={saleQuantity} onChange={(e) => setSaleQuantity(e.target.value)} required style={{ display: "block", margin: "8px 0", padding: "6px", width: "100%" }} />
        <button type="submit" style={{ padding: "8px 12px", marginTop: "10px" }}>Record Sale</button>
      </form>

      <h2 style={{ marginTop: "30px" }}>Sales History</h2>
      <ul>
        {sales.map((s) => (
          <li key={s.sale_id}>
            {s.product_name} — {s.quantity} units on {s.sale_date}
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}
