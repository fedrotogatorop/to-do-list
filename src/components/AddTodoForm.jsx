import React, { useState } from 'react';
import Button from './Button';

const AddTodoForm = ({ addTodo, categories }) => {
    const [text, setText] = useState('');
    const [category, setCategory] = useState('Personal');
    const [priority, setPriority] = useState('Medium');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        
        addTodo({ text, category, priority });
        setText('');
        setIsExpanded(false);
    };

    const containerStyle = {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: '16px',
        padding: '1rem',
        marginBottom: '2rem',
        border: '1px solid var(--card-border)',
    };

    const topRow = {
        display: 'flex',
        gap: '1rem',
    };

    const inputStyle = {
        flex: 1,
        padding: '1rem',
        borderRadius: '12px',
        border: '1px solid var(--card-border)',
        backgroundColor: 'rgba(0,0,0,0.2)',
        color: 'var(--text-primary)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'var(--transition)',
    };

    const optionsRow = {
        display: 'flex',
        gap: '1rem',
        marginTop: '1rem',
        animation: 'fadeIn 0.3s ease-out',
    };

    const selectStyle = {
        flex: 1,
        padding: '0.8rem',
        borderRadius: '10px',
        border: '1px solid var(--card-border)',
        backgroundColor: '#1a1a20',
        color: 'var(--text-primary)',
        outline: 'none',
        cursor: 'pointer',
    };

    return (
        <form onSubmit={handleSubmit} style={containerStyle}>
            <div style={topRow}>
                <input
                    type="text"
                    placeholder="Add a new task..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onFocus={() => setIsExpanded(true)}
                    style={inputStyle}
                />
                <Button type="submit" variant="primary" style={{ padding: '0 2rem' }}>
                    +
                </Button>
            </div>

            {isExpanded && (
                <div style={optionsRow}>
                    <select 
                        value={category} 
                        onChange={(e) => setCategory(e.target.value)}
                        style={selectStyle}
                    >
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>

                    <select 
                        value={priority} 
                        onChange={(e) => setPriority(e.target.value)}
                        style={selectStyle}
                    >
                        <option value="Low">Low Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="High">High Priority</option>
                    </select>
                </div>
            )}
        </form>
    );
};

export default AddTodoForm;
