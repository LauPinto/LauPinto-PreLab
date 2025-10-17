import { useState, useEffect, use } from 'react';
import { ItemList } from '../ItemList/ItemList';
import './ItemListContainer.css'

export const ItemListContainer = () => {
const [products, setProducts] = useState([])

useEffect(() => {
    fetch("/data/products.json")
        .then((res) => {
            if (!res.ok) {
                throw new Error("Hubo problemas al buscar productos");
            }
            return res.json();
        })
        .then((data) => {
            setProducts(data);
        })
        .catch((err) => {
            console.log(err);
        });
}, []);

    return (
    <section>
        <h1>🎮 Bienvenidos a Glitch Haven 🎮</h1>
        <div className="itemListContainer">
        <ItemList list={products}/>
        </div>
    </section>
    );
};