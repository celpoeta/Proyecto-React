const ProductCard = ({ product }) => {

    return (
        <article className="product-card">
            {console.log('esta funcionando el lopp', product.id)}
            <a className="detalle-link" href={product.detalleUrl}>
                <figure>
                    <img className="imagen-producto" src={product.imagen} alt={product.alt} />
                </figure>
            </a>
            <div className="info-card">
                <p className="price">{product.precio}</p>
                <p className="title">{product.nombre}</p>
            </div>
            <a className="add-cart" href="#">
                <figure>
                    <img className="icono-carrito" src={product.iconoCarrito} alt={product.altIconoCarrito} />
                </figure>
            </a>
        </article>
    )
}

export default ProductCard;