/* exemple cours */
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCategory, setMinPrice } from './components/actions';
import ProductItem from './components/ProductItem';
import './App.css';
export default function App() {
   const dispatch = useDispatch();
  const { items, filterCategory, minPrice } = useSelector((state) => state);

  const produits = items
    .filter((elem) => (filterCategory ? elem.category === filterCategory : true))
    .filter((elem) => elem.price >= minPrice);
return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Catalogue Produits</h1>
        <p className="app-subtitle">
          Filtre: {filterCategory ?? 'Toutes'} • Prix min: {minPrice}€
        </p>
      </header>

      <section className="controls">
        <div className="control-group">
          <span className="control-label">Catégorie</span>
          <div className="buttons">
            <button className="btn" onClick={() => dispatch(setCategory(null))}>Tous</button>
            <button className="btn" onClick={() => dispatch(setCategory('Informatique'))}>Informatique</button>
            <button className="btn" onClick={() => dispatch(setCategory('Téléphonie'))}>Téléphonie</button>
            <button className="btn" onClick={() => dispatch(setCategory('Périphériques'))}>Périphériques</button>
            <button className="btn" onClick={() => dispatch(setCategory('Wearables'))}>Wearables</button>
            <button className="btn" onClick={() => dispatch(setCategory('Accessoires'))}>Accessoires</button>
          </div>
        </div>

        <div className="control-group">
          <span className="control-label">Prix minimum</span>
          <div className="buttons">
            <button className="btn" onClick={() => dispatch(setMinPrice(0))}>0€+</button>
            <button className="btn" onClick={() => dispatch(setMinPrice(100))}>100€+</button>
            <button className="btn" onClick={() => dispatch(setMinPrice(300))}>300€+</button>
            <button className="btn" onClick={() => dispatch(setMinPrice(600))}>600€+</button>
            <button className="btn" onClick={() => dispatch(setMinPrice(1000))}>1000€+</button>
          </div>
        </div>
      </section>

      <main className="products-grid">
        {produits.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </main>
    </div>
  );
}
/*  */
