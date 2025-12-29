import React from 'react';

export const Layout = ({ children }) => {
    return (
        <>
            <div className="app-background"></div>
            <div className="layout-container" style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '2rem',
                minHeight: '100vh',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <header style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem',
                    padding: '1rem 0'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 20px rgba(255, 140, 0, 0.3)'
                        }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                                <path d="M7 2v20" />
                                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                            </svg>
                        </div>
                        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Chef<span className="accent-text">AI</span></h1>
                    </div>
                    <nav>
                        {/* Navigation items can go here */}
                    </nav>
                </header>

                <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {children}
                </main>
            </div>
        </>
    );
};
