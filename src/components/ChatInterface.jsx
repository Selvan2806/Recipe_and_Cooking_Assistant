import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ChefHat } from 'lucide-react';
import { aiAgent } from '../utils/Retriever';
import { RecipeCard } from './RecipeCard';

export const ChatInterface = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'ai', text: "Hello! I'm your personal Chef AI. I can help you find recipes or give cooking tips. What are you in the mood for?" }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // Call the AI Agent (now Async with Real LLM)
        try {
            const retrieval = aiAgent.search(userMsg.text);
            const responseText = await aiAgent.generateResponse(userMsg.text, retrieval);

            const aiMsg = {
                id: Date.now() + 1,
                sender: 'ai',
                text: responseText,
                relatedData: retrieval?.type === 'recipe' ? retrieval.data : null
            };

            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: "Sorry, I had trouble connecting to the kitchen server." }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
                <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                maxWidth: '80%',
                                display: 'flex',
                                gap: '1rem',
                                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
                            }}
                        >
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '50%',
                                background: msg.sender === 'user' ? '#333' : 'var(--glass-highlight)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                {msg.sender === 'ai' ? <ChefHat size={20} color="var(--color-primary)" /> : <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#fff' }}></div>}
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                                <div style={{
                                    padding: '1rem 1.5rem',
                                    borderRadius: '16px',
                                    background: msg.sender === 'user' ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                                    border: msg.sender === 'user' ? 'none' : '1px solid var(--glass-border)',
                                    color: 'white',
                                    lineHeight: '1.5'
                                }}>
                                    {msg.text}
                                </div>

                                {msg.relatedData && (
                                    <button
                                        className="glass-button"
                                        onClick={() => setSelectedRecipe(msg.relatedData)}
                                        style={{ fontSize: '0.9rem', color: 'var(--color-accent)' }}
                                    >
                                        View Recipe: {msg.relatedData.title} &rarr;
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}

                    {/* Featured Dashboard - only show if just the greeting exists */}
                    {messages.length === 1 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            style={{ margin: '2rem 1rem' }}
                        >
                            <h3 style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', fontWeight: '500' }}>Featured & Trending</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                {[
                                    { title: 'Dal Tadka', desc: 'Classic comfort lentils' },
                                    { title: 'Butter Chicken', desc: 'Rich & creamy curry' },
                                    { title: 'Mutton Biryani', desc: 'Royal rice dish' },
                                    { title: 'Classic Smash Burger', desc: 'Quick American dinner' }
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="glass-panel"
                                        onClick={() => {
                                            setInputValue(`I want to make ${item.title}`);
                                        }}
                                        style={{
                                            padding: '1.5rem',
                                            borderRadius: '16px',
                                            cursor: 'pointer',
                                            transition: 'transform 0.2s',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '0.5rem'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                    >
                                        <div style={{ width: '40px', height: '40px', background: 'rgba(255,140,0,0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                                            <ChefHat size={20} />
                                        </div>
                                        <h4 style={{ margin: 0 }}>{item.title}</h4>
                                        <span style={{ fontSize: '0.8rem', color: '#888' }}>{item.desc}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '1rem', marginLeft: '1rem' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--glass-highlight)' }}></div>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', color: '#999' }}>
                                AI Chef is thinking...
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div style={{ padding: '1.5rem', marginTop: '1rem' }} className="glass-panel">
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <input
                            type="text"
                            className="glass-input"
                            placeholder="Ask for a recipe (e.g., 'spicy chicken', 'vegetarian dinner')..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <button
                            onClick={handleSend}
                            style={{
                                background: 'var(--color-primary)',
                                border: 'none',
                                width: '50px',
                                height: '50px',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white'
                            }}
                        >
                            <Send size={24} />
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {selectedRecipe && (
                    <RecipeCard recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
                )}
            </AnimatePresence>
        </>
    );
};
