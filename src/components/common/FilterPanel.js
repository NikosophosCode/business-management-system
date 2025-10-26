import React from 'react';

const FilterPanel = ({ filters, onFilterChange }) => {
    const handleFilterChange = (event) => {
        const { name, value } = event.target;
        onFilterChange(name, value);
    };

    return (
        <div className="filter-panel">
            <h3>Filters</h3>
            <label>
                Customer Name:
                <input
                    type="text"
                    name="customerName"
                    value={filters.customerName}
                    onChange={handleFilterChange}
                />
            </label>
            <label>
                Product Category:
                <select
                    name="productCategory"
                    value={filters.productCategory}
                    onChange={handleFilterChange}
                >
                    <option value="">All</option>
                    <option value="electronics">Electronics</option>
                    <option value="clothing">Clothing</option>
                    <option value="grocery">Grocery</option>
                </select>
            </label>
            <label>
                Date Range:
                <input
                    type="date"
                    name="startDate"
                    value={filters.startDate}
                    onChange={handleFilterChange}
                />
                to
                <input
                    type="date"
                    name="endDate"
                    value={filters.endDate}
                    onChange={handleFilterChange}
                />
            </label>
        </div>
    );
};

export default FilterPanel;