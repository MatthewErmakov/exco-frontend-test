import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProductDetails from './components/shopping-list/ProductDetails';
import ShoppingList from './components/shopping-list/ShoppingList';
import styles from './App.module.css';

function App() {
    return (
        <main className={styles.app}>
            <Routes>
                <Route path="/" element={<ShoppingList />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </main>
    );
}

export default App;
