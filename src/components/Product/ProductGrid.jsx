import ProductCard from "./ProductCart";

const ProductGrid = ({ products = [] }) => {

    return (
        <main className="main">
            <section className="search-bar">
                <input type="text" placeholder="Search product" />
                <span className="order"><b>Order:</b> Most Recent</span>
            </section>
            <section className="product-grid" id="contenedor-productos">
                {
                    products.map((productRow) => (
                        <ProductCard product={productRow} />
                    ))
                }
            </section>
        </main>
    )
}

export default ProductGrid;