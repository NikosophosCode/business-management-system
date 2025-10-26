import React, { useState, useEffect } from 'react';
import { addProduct, updateProduct } from '../../services/productService';

const ProductForm = ({ product, onSave }) => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (product) {
            setName(product.name);
            setPrice(product.price);
            setDescription(product.description);
        }
    }, [product]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const productData = { name, price, description };
        if (product) {
            updateProduct(product.id, productData).then(onSave);
        } else {
            addProduct(productData).then(onSave);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Price:</label>
                <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>
            <button type="submit">{product ? 'Update' : 'Add'} Product</button>
        </form>
    );
};

export default ProductForm;