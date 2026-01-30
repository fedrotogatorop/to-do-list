import React from 'react';

const Footer = () => {
    const footerStyle = {
        marginTop: 'auto',
        padding: '2rem 0',
        borderTop: '1px solid var(--card-border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
    };

    const linkStyle = {
        color: 'var(--accent-color)',
        textDecoration: 'none',
        fontWeight: 'bold',
        transition: 'var(--transition)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    };

    const imgStyle = {
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid var(--accent-color)',
    };

    return (
        <footer style={footerStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src="/logo.jpg" alt="FedTech Logo" style={imgStyle} />
                <span>
                    CREATED BY <strong>FEDRO SAUT WIBISONO TOGATOROP</strong>
                </span>
            </div>
            
            <a 
                href="https://fedrotogatorop.fun/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={linkStyle}
                onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseOut={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
            >
                Visit FedTech Toga
            </a>
            
            <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                &copy; {new Date().getFullYear()} All Rights Reserved.
            </span>
        </footer>
    );
};

export default Footer;
