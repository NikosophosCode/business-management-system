import React, { useState, useEffect } from 'react';
import { addCustomer, updateCustomer } from '../../services/customerService';
import { validateCustomer } from '../../utils/validators';

const CustomerForm = ({ customer, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (customer) {
            setFormData(customer);
        }
    }, [customer]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateCustomer(formData);
        if (Object.keys(validationErrors).length === 0) {
            if (customer) {
                updateCustomer(formData).then(() => onSave());
            } else {
                addCustomer(formData).then(() => onSave());
            }
        } else {
            setErrors(validationErrors);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                {errors.name && <span>{errors.name}</span>}
            </div>
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                {errors.email && <span>{errors.email}</span>}
            </div>
            <div>
                <label>Phone:</label>
                <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                />
                {errors.phone && <span>{errors.phone}</span>}
            </div>
            <button type="submit">{customer ? 'Update' : 'Add'} Customer</button>
        </form>
    );
};

export default CustomerForm;