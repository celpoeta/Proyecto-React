import { useEffect, useState } from "react";

export default function useProduct(url = 'data/productos.json') {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function dataProducts() {
            try {
                const response = await fetch(url);
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false)
            }
        }

        dataProducts();
    }, [url]);

    return { products, loading, error }
}
