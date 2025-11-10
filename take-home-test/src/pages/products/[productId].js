import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/navbar";

export default function ProductPage() {
  const router = useRouter();
  const { productId } = router.query;

  const [variants, setVariants] = useState([]);

  useEffect(() => {
    if (!productId) return;

    fetch(`/api/variants?productId=${productId}`)
      .then((res) => res.json())
      .then((data) => setVariants(data))
      .catch((err) => console.error(err));
  }, [productId]);

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />
      <h1>Product {productId} - Variants</h1>

      {variants.length === 0 ? (
        <p>No variants found.</p>
      ) : (
        <ul>
          {variants.map((v, index) => (
            <li key={v.variant_id || index}>
              {v.variant_name} - Price: ${v.price}
            </li>
          ))}

        </ul>
      )}
    </div>
  );
}
