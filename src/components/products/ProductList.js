import React, { useEffect, useState } from 'react';
import { getProducts } from '../../services/productService';
import ProductDetail from './ProductDetail';
import SearchBar from '../common/SearchBar';
import FilterPanel from '../common/FilterPanel';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({});

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getProducts();
            setProducts(data);
        };
        fetchProducts();
    }, []);

    const handleProductSelect = (product) => {
        setSelectedProduct(product);
    };

    const handleSearchChange = (term) => {
        setSearchTerm(term);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const filteredProducts = products.filter(product => {
        return product.name.toLowerCase().includes(searchTerm.toLowerCase());
        // Add additional filtering logic based on filters state if needed
    });

    return (
        <div>
            <h1>Product List</h1>
            <SearchBar onSearchChange={handleSearchChange} />
            <FilterPanel onFilterChange={handleFilterChange} />
            <ul>
                {filteredProducts.map(product => (
                    <li key={product.id} onClick={() => handleProductSelect(product)}>
                        {product.name}
                    </li>
                ))}
            </ul>
            {selectedProduct && <ProductDetail product={selectedProduct} />}
        </div>
    );
};

export default ProductList;