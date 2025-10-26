import React from 'react';

const PurchaseDetail = ({ purchase }) => {
    if (!purchase) {
        return <div>No purchase details available.</div>;
    }

    return (
        <div className="purchase-detail">
            <h2>Purchase Detail</h2>
            <p><strong>Purchase ID:</strong> {purchase.id}</p>
            <p><strong>Customer:</strong> {purchase.customerName}</p>
            <p><strong>Date:</strong> {new Date(purchase.date).toLocaleDateString()}</p>
            <p><strong>Total Amount:</strong> ${purchase.totalAmount.toFixed(2)}</p>
            <h3>Products:</h3>
            <ul>
                {purchase.products.map((product, index) => (
                    <li key={index}>
                        {product.name} - ${product.price.toFixed(2)} (Quantity: {product.quantity})
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PurchaseDetail;