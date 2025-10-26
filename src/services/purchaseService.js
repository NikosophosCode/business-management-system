import { getCustomers } from './customerService';
import { getProducts } from './productService';

let purchaseHistory = [];

export const recordPurchase = (customerId, productId, quantity) => {
    const purchase = {
        id: purchaseHistory.length + 1,
        customerId,
        productId,
        quantity,
        date: new Date().toISOString(),
    };
    purchaseHistory.push(purchase);
    return purchase;
};

export const getPurchaseHistory = (customerId) => {
    return purchaseHistory.filter(purchase => purchase.customerId === customerId);
};

export const getAllPurchases = () => {
    return purchaseHistory;
};

export const getPurchaseDetail = (purchaseId) => {
    return purchaseHistory.find(purchase => purchase.id === purchaseId);
};