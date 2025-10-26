const formatDate = (date) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString(undefined, options);
};

const calculateTotal = (items) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
};

const generateUniqueId = () => {
    return '_' + Math.random().toString(36).substr(2, 9);
};

export { formatDate, calculateTotal, generateUniqueId };