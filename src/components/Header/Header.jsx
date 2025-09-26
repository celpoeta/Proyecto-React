const Header = () => {
    return (
        <header>
            <a href="#">
                <div className="logo">
                    <figure>
                        <img src="img/logos/logo_yard_sale.svg" alt />
                    </figure>
                </div>
            </a>
            <nav className="nav">
                <a href="#">All</a>
                <a href="#">Clothes</a>
                <a href="#">Electronics</a>
                <a href="#" className="active">Furniture</a>
                <a href="#">Toys</a>
                <a href="#">Others</a>
            </nav>
            <nav class="right-links">

                <a href="#user-menu" id="user">camilayokoo@gmail.com</a>

                <a href="#user-menu" className="user-icon">
                    <figure>
                        <img src="img/iconos/flecha2.png"
                            alt="Toggle menu" />
                    </figure>
                </a>

                <a href="#shopping-cart" className="carrito">
                    <figure>
                        <img
                            src="img/iconos/icon_shopping_cart_notification.svg"
                            alt />
                    </figure>
                </a>
            </nav>
        </header>
    )
}

export default Header;