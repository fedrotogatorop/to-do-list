import React from 'react';
import Button from './Button';

const TodoItem = ({ todo, toggleTodo, deleteTodo }) => {
    
    // Helper to get priority color
    const getPriorityColor = (p) => {
        switch(p) {
            case 'High': return 'var(--priority-high)';
            case 'Medium': return 'var(--priority-medium)';
            case 'Low': return 'var(--priority-low)';
            default: return 'var(--text-secondary)';
        }
    };

    const getCategoryColor = (c) => {
        switch(c) {
            case 'Work': return 'var(--cat-work)';
            case 'Personal': return 'var(--cat-personal)';
            case 'Shopping': return 'var(--cat-shopping)';
            case 'Health': return 'var(--cat-health)';
            case 'Code': return '#cbd5e1';
            default: return 'var(--text-secondary)';
        }
    };

    const itemStyle = {
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: '1rem',
        padding: '1.25rem',
        marginBottom: '0.75rem',
        backgroundColor: 'var(--card-bg)',
        borderRadius: '16px',
        border: 'var(--glass-border)',
        backdropFilter: 'blur(10px)',
        transition: 'var(--transition)',
        opacity: todo.completed ? 0.5 : 1,
        transform: todo.completed ? 'scale(0.98)' : 'scale(1)',
    };

    const checkboxStyle = {
        width: '24px',
        height: '24px',
        borderRadius: '8px',
        border: '2px solid',
        borderColor: todo.completed ? 'var(--accent-color)' : 'var(--text-tertiary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        backgroundColor: todo.completed ? 'var(--accent-color)' : 'transparent',
        marginTop: '2px', // visually align
        transition: 'var(--transition)',
    };

    const metaStyle = {
        fontSize: '0.75rem',
        display: 'flex',
        gap: '0.8rem',
        marginTop: '0.4rem',
        color: 'var(--text-secondary)',
    };

    return (
        <div style={itemStyle} className="animate-in">
            {/* Checkbox */}
            <div onClick={() => toggleTodo(todo.id)} style={checkboxStyle}>
                {todo.completed && <span style={{ color: 'white', fontSize: '14px', fontWeight: '900' }}>✓</span>}
            </div>

            {/* Content */}
            <div style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }} onClick={() => toggleTodo(todo.id)}>
                <span style={{ 
                    fontSize: '1rem', 
                    fontWeight: '500', 
                    textDecoration: todo.completed ? 'line-through' : 'none' 
                }}>
                    {todo.text}
                </span>
                
                <div style={metaStyle}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span style={{ 
                            width: '8px', height: '8px', borderRadius: '50%', 
                            backgroundColor: getCategoryColor(todo.category) 
                        }}></span>
                        {todo.category}
                    </span>
                    <span style={{ color: getPriorityColor(todo.priority) }}>
                        {todo.priority} Priority
                    </span>
                    <span>
                        {new Date(todo.date).toLocaleDateString()}
                    </span>
                </div>
            </div>

            {/* Actions */}
            <Button variant="danger" onClick={() => deleteTodo(todo.id)} style={{ padding: '0.5rem', alignSelf: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
            </Button>
        </div>
    );
};

export default TodoItem;
