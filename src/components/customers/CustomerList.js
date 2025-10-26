import React, { useEffect, useState } from 'react';
import { getCustomers } from '../../services/customerService';
import CustomerDetail from './CustomerDetail';

const CustomerList = () => {
    const [customers, setCustomers] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    useEffect(() => {
        const fetchCustomers = async () => {
            const data = await getCustomers();
            setCustomers(data);
        };
        fetchCustomers();
    }, []);

    const handleSelectCustomer = (customer) => {
        setSelectedCustomer(customer);
    };

    return (
        <div>
            <h2>Customer List</h2>
            <ul>
                {customers.map(customer => (
                    <li key={customer.id} onClick={() => handleSelectCustomer(customer)}>
                        {customer.name}
                    </li>
                ))}
            </ul>
            {selectedCustomer && <CustomerDetail customer={selectedCustomer} />}
        </div>
    );
};

export default CustomerList;