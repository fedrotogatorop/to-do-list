import React from 'react';

const Header = ({ taskCount, completedCount }) => {
    const headerContainer = {
        padding: '1rem 0 2rem 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    };

    const logoSection = {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    };

    const logoImg = {
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        boxShadow: '0 0 20px var(--accent-glow)',
    };

    const titleStyle = {
        fontSize: '1.8rem',
        fontWeight: '800',
        background: 'linear-gradient(135deg, #fff 0%, #a0a0b0 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        letterSpacing: '-1px',
    };

    const titleSmall = {
        display: 'block',
        fontSize: '0.9rem',
        color: 'var(--accent-color)',
        fontWeight: '600',
        letterSpacing: '1px',
        textTransform: 'uppercase',
    };

    const progressRing = {
        position: 'relative',
        width: '60px',
        height: '60px',
    };

    const percentage = taskCount === 0 ? 0 : Math.round((completedCount / taskCount) * 100);
    const strokeDasharray = 2 * Math.PI * 26; // r=26
    const strokeDashoffset = strokeDasharray - (percentage / 100) * strokeDasharray;

    return (
        <header style={headerContainer}>
            <div style={logoSection}>
                <img src="/logo.jpg" alt="Logo" style={logoImg} />
                <div>
                    <span style={titleSmall}>FedTech Toga</span>
                    <h1 style={titleStyle}>Task Master</h1>
                </div>
            </div>

            <div style={progressRing} title={`${percentage}% Completed`}>
                 <svg width="60" height="60" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                        cx="30" cy="30" r="26"
                        fill="transparent"
                        stroke="var(--bg-secondary)"
                        strokeWidth="6"
                    />
                     <circle
                        cx="30" cy="30" r="26"
                        fill="transparent"
                        stroke="var(--accent-color)"
                        strokeWidth="6"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                    />
                 </svg>
                 <div style={{
                     position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                     display: 'flex', alignItems: 'center', justifyContent: 'center',
                     fontSize: '0.8rem', fontWeight: 'bold', color: 'white'
                 }}>
                     {percentage}%
                 </div>
            </div>
        </header>
    );
};

export default Header;
