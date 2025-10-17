import { useCartContext } from "../../context/CartContext/useCartContext";
import "./ItemDetail.css";

export const ItemDetail = ({ detail }) => {
    const { addItem } = useCartContext();

    return (
    <section className="detail-container">
    <div className="detail-card">
        <img src={detail.imageUrl} alt={detail.name} className="detail-image" />
        <div className="detail-info">
            <h2 className="detail-title">{detail.name}</h2>
            <p className="detail-price">Precio: ${detail.price}</p>
            <p className="detail-short">{detail.description}</p>
            <p className="detail-long">{detail.longDescription}</p>
            <button
            className="add-button"
            onClick={() => addItem(detail)}
            >
            Agregar al carrito
            </button>
        </div>
    </div>
    </section>
);
};
