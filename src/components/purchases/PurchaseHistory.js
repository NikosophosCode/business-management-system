import React, { useEffect, useState } from 'react';
import { getPurchaseHistory } from '../../services/purchaseService';

const PurchaseHistory = ({ customerId }) => {
    const [purchases, setPurchases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPurchaseHistory = async () => {
            try {
                const data = await getPurchaseHistory(customerId);
                setPurchases(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (customerId) {
            fetchPurchaseHistory();
        }
    }, [customerId]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h2>Purchase History</h2>
            <ul>
                {purchases.map((purchase) => (
                    <li key={purchase.id}>
                        <div>Date: {purchase.date}</div>
                        <div>Total: ${purchase.total}</div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PurchaseHistory;