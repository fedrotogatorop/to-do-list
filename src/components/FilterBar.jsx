import React from 'react';

const FilterBar = ({ currentFilter, setFilter, categories }) => {
    const containerStyle = {
        display: 'flex',
        gap: '0.8rem',
        overflowX: 'auto',
        paddingBottom: '0.5rem',
        marginBottom: '1.5rem',
        scrollbarWidth: 'none', 
    };

    const chips = ['All', ...categories];

    return (
        <div style={containerStyle}>
            {chips.map(cat => (
                <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        background: currentFilter === cat ? 'var(--accent-color)' : 'rgba(255,255,255,0.05)',
                        color: currentFilter === cat ? 'white' : 'var(--text-secondary)',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        border: '1px solid transparent',
                        flexShrink: 0,
                        transition: 'var(--transition)',
                    }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
