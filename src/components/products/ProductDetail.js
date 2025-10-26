import React from 'react';

const ProductDetail = ({ product }) => {
    if (!product) {
        return <div>No product selected</div>;
    }

    return (
        <div className="product-detail">
            <h2>{product.name}</h2>
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Description:</strong> {product.description}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
        </div>
    );
};

export default ProductDetail;