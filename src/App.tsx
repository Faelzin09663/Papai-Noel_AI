import React, { useState, useRef, useEffect } from 'react';
import { Send, RefreshCw, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGeminiChat } from './hooks/useGeminiChat';
import SnowEffect from './components/SnowEffect';
import TypingIndicator from './components/TypingIndicator';
import ARModal from './components/ARModal';
import { GEMINI_API_KEY } from './lib/constants';

import senaiLogo from './assets/senai-logo.png';

function App() {
    const [input, setInput] = useState('');
    const [isARModalOpen, setIsARModalOpen] = useState(false);
    const { messages, isLoading, sendMessage, userName, resetChat, error } = useGeminiChat(GEMINI_API_KEY);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        sendMessage(input);
        setInput('');
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#1a472a] to-[#0d2e1b] text-white font-sans relative overflow-hidden">
            <SnowEffect />

            {/* Header */}
            <header className="fixed top-0 w-full z-20 bg-white/10 backdrop-blur-md border-b border-white/20 p-4 flex justify-between items-center shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-santa-red rounded-full flex items-center justify-center border-2 border-santa-gold shadow-md">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white drop-shadow-md">Papai Noel AI</h1>
                            <p className="text-xs text-santa-gold font-medium">Converse com o bom velhinho</p>
                        </div>
                    </div>
                    <div className="h-8 w-px bg-white/20 mx-2"></div>
                    <img src={senaiLogo} alt="SENAI Logo" className="h-8 object-contain" />
                </div>
                <button
                    onClick={() => { resetChat(); window.location.reload(); }}
                    className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors text-white/90"
                    title="Novo Aluno / Reiniciar"
                >
                    <RefreshCw className="w-5 h-5" />
                </button>
            </header>

            {/* Main Chat Area */}
            <main className="pt-24 pb-40 px-4 max-w-2xl mx-auto min-h-screen flex flex-col justify-end z-10 relative">
                <div className="space-y-6">
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`flex items-end gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                    {/* Avatar */}
                                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center shadow-sm ${msg.role === 'santa' ? 'bg-santa-red border border-santa-gold' : 'bg-blue-500 border border-blue-300'
                                        }`}>
                                        {msg.role === 'santa' ? (
                                            <span className="text-lg">🎅</span>
                                        ) : (
                                            <User className="w-5 h-5 text-white" />
                                        )}
                                    </div>

                                    {/* Bubble */}
                                    <div className={`p-4 rounded-2xl shadow-md backdrop-blur-sm text-sm md:text-base leading-relaxed ${msg.role === 'user'
                                            ? 'bg-santa-green/90 text-white rounded-br-none border border-white/10'
                                            : 'bg-white/90 text-gray-800 rounded-bl-none border border-white/40'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start"
                        >
                            <div className="flex items-end gap-2">
                                <div className="w-8 h-8 bg-santa-red rounded-full flex items-center justify-center border border-santa-gold">
                                    <span className="text-lg">🎅</span>
                                </div>
                                <TypingIndicator />
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>
            </main>

            {/* Continuar Button */}
            <div className="fixed bottom-24 left-0 right-0 z-20 flex justify-center px-4">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsARModalOpen(true)}
                    className="px-8 py-3 bg-santa-gold hover:bg-yellow-500 text-gray-900 font-semibold rounded-full shadow-lg transition-all duration-300 border-2 border-white/30 backdrop-blur-sm"
                >
                    Continuar
                </motion.button>
            </div>

            {/* Input Area */}
            <footer className="fixed bottom-0 w-full bg-white/10 backdrop-blur-xl border-t border-white/20 p-4 z-20">
                <div className="max-w-2xl mx-auto">
                    <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={userName ? `Escreva para o Papai Noel, ${userName}...` : "Digite seu nome..."}
                            disabled={isLoading}
                            className="w-full p-4 pr-12 rounded-full bg-white/90 text-gray-800 placeholder-gray-500 shadow-lg focus:outline-none focus:ring-2 focus:ring-santa-gold transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            className="absolute right-2 p-2 bg-santa-red hover:bg-red-700 text-white rounded-full shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                    {error && (
                        <p className="text-red-300 text-xs mt-2 text-center">{error}</p>
                    )}
                </div>
            </footer>

            {/* AR Modal */}
            <ARModal 
                isOpen={isARModalOpen} 
                onClose={() => setIsARModalOpen(false)}
                onReset={resetChat}
            />
        </div>
    );
}

export default App;
