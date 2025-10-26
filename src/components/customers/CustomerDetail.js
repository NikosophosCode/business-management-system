import React from 'react';
import { useParams } from 'react-router-dom';
import customerService from '../../services/customerService';

const CustomerDetail = () => {
    const { id } = useParams();
    const [customer, setCustomer] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    React.useEffect(() => {
        const fetchCustomer = async () => {
            try {
                const data = await customerService.getCustomerById(id);
                setCustomer(data);
            } catch (err) {
                setError('Error fetching customer details');
            } finally {
                setLoading(false);
            }
        };

        fetchCustomer();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h2>Customer Details</h2>
            {customer ? (
                <div>
                    <p><strong>Name:</strong> {customer.name}</p>
                    <p><strong>Email:</strong> {customer.email}</p>
                    <p><strong>Phone:</strong> {customer.phone}</p>
                    <p><strong>Address:</strong> {customer.address}</p>
                </div>
            ) : (
                <p>No customer found.</p>
            )}
        </div>
    );
};

export default CustomerDetail;