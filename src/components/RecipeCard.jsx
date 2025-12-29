import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Flame } from 'lucide-react';

export const RecipeCard = ({ recipe, onClose }) => {
    if (!recipe) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'rgba(0, 0, 0, 0.75)',
                backdropFilter: 'blur(8px)',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem'
            }}
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel"
                style={{
                    width: '100%',
                    maxWidth: '700px',
                    maxHeight: '90vh',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '24px',
                    position: 'relative',
                    background: 'var(--color-bg-dark)'
                }}
            >
                <div style={{
                    padding: '1.5rem 2rem',
                    borderBottom: '1px solid var(--glass-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'start'
                }}>
                    <div>
                        <span style={{
                            background: 'var(--color-primary)',
                            color: 'white',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: '600'
                        }}>
                            {recipe.cuisine}
                        </span>
                        <h2 style={{ fontSize: '1.8rem', marginTop: '0.5rem', lineHeight: 1.2 }}>{recipe.title}</h2>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            color: 'white',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        ✕
                    </button>
                </div>

                <div style={{ overflowY: 'auto', padding: '2rem', flex: 1 }}>
                    <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', color: '#ccc' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Clock size={18} /> {recipe.time}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Flame size={18} /> {recipe.difficulty}
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Ingredients</h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.5rem' }}>
                            {recipe.ingredients.map((ing, i) => (
                                <li key={i} style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                                    <span style={{ width: '6px', height: '6px', background: 'var(--color-accent)', borderRadius: '50%', flexShrink: 0 }}></span>
                                    {ing}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Instructions</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {recipe.instructions.map((step, i) => (
                                <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{
                                        color: 'var(--color-bg-dark)',
                                        background: 'var(--color-primary)',
                                        fontWeight: 'bold',
                                        fontSize: '1rem',
                                        minWidth: '28px',
                                        height: '28px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0
                                    }}>{i + 1}</div>
                                    <p style={{ margin: 0, color: '#e2e8f0', paddingTop: '2px' }}>{step}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};
