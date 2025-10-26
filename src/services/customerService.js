export const customers = [];

export const addCustomer = (customer) => {
    customers.push(customer);
};

export const getCustomers = () => {
    return customers;
};

export const updateCustomer = (id, updatedCustomer) => {
    const index = customers.findIndex(customer => customer.id === id);
    if (index !== -1) {
        customers[index] = { ...customers[index], ...updatedCustomer };
    }
};

export const deleteCustomer = (id) => {
    const index = customers.findIndex(customer => customer.id === id);
    if (index !== -1) {
        customers.splice(index, 1);
    }
};

export const getCustomerById = (id) => {
    return customers.find(customer => customer.id === id);
};