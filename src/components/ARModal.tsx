import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ARModalProps {
    isOpen: boolean;
    onClose: () => void;
    onReset: () => void;
}

const ARModal: React.FC<ARModalProps> = ({ isOpen, onClose, onReset }) => {
    const [selectedOption, setSelectedOption] = useState<any | null>(null);
    const hasResetRef = useRef(false);

    // Reset selectedOption and chat when modal closes
    useEffect(() => {
        if (!isOpen && !hasResetRef.current) {
            setSelectedOption(null);
            // Call onReset to clear chat history for next user
            onReset();
            hasResetRef.current = true;
        } else if (isOpen) {
            // Reset the flag when modal opens
            hasResetRef.current = false;
        }
    }, [isOpen, onReset]);

    const options = [
        {
            id: 1,
            title: 'Opção 1',
            description: 'Siga o orientador **Felipe** para uma experiência em realidade aumentada',
            guide: 'Felipe',
            confirmationText: 'Feche os olhos e imagine que estamos embarcando numa viagem mágica. Vamos visitar vilas no Norte gelado, cidades iluminadas na Europa, mercados natalinos cheios de alegria; depois, pulamos para lugares tropicais onde o Natal tem aroma de mar e calor. Em cada destino, ouvimos músicas diferentes, vemos árvores decoradas de modos diversos, e sentimos o espírito de amor e união que o Natal traz ao redor do mundo.'
        },
        {
            id: 2,
            title: 'Opção 2',
            description: 'Siga o orientador **Miguel** para uma experiência em realidade aumentada',
            guide: 'Miguel',
            confirmationText: (
                <>
                    Agora você vai entrar numa experiência de Natal em realidade virtual.<br/><br/>
                    Imagine que você está visitando o Polo Norte, onde a neve cai suavemente e onde vive o Papai Noel.<br/>
                    Respire fundo… deixe sua mente relaxar.<br/>
                    Quando colocar o óculos, você estará sentado dentro de um trenó especial, criado pelo Papai Noel.<br/>
                    Pode olhar para todos os lados.<br/>
                    Pronto? Vamos começar!
                </>
            )
        },
        {
            id: 3,
            title: 'Opção 3',
            description: 'Siga o orientador **Joao Pedro** para uma experiência em realidade aumentada',
            guide: 'Joao Pedro',
            confirmationText: 'Bem-vindo(a)! Estamos prestes a decolar no trenó — feche os olhos por um segundo, respire fundo... agora abra e veja as luzes acesas, famílias celebrando, o som de risos e de música de Natal. Sinta o ar gelado e a magia dessa noite encantada.'
        }
    ];

    const handleOptionClick = (option: any) => {
        console.log(`Selected option ${option.id}`);
        setSelectedOption(option);
    };

    const handleClose = () => {
        setSelectedOption(null);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    onClick={handleClose}
                >
                    {/* Backdrop with blur - darker when guide is selected */}
                    <div className={`absolute inset-0 backdrop-blur-md transition-colors duration-500 ${
                        selectedOption ? 'bg-black/95' : 'bg-black/80'
                    }`} />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative z-10 w-full max-w-4xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute -top-12 right-0 p-2 text-white hover:text-santa-gold transition-colors"
                            aria-label="Fechar"
                        >
                            <X className="w-8 h-8" />
                        </button>

                        <AnimatePresence mode="wait">
                            {!selectedOption ? (
                                // Options Selection View
                                <motion.div
                                    key="options"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    {/* Title */}
                                    <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 drop-shadow-lg">
                                        Escolha uma opção
                                    </h2>

                                    {/* Options Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {options.map((option) => (
                                            <motion.button
                                                key={option.id}
                                                whileHover={{ scale: 1.05, y: -5 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={() => handleOptionClick(option)}
                                                className="group relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border-2 border-transparent hover:border-santa-gold transition-all duration-300 text-left overflow-hidden"
                                            >
                                                {/* Gradient Overlay on Hover */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-santa-red/10 to-santa-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                                {/* Content */}
                                                <div className="relative z-10">
                                                    {/* Title */}
                                                    <h3 className="text-2xl font-bold text-santa-red mb-4 group-hover:text-santa-green transition-colors">
                                                        {option.title}
                                                    </h3>

                                                    {/* Description */}
                                                    <p className="text-gray-700 leading-relaxed text-base">
                                                        Siga o orientador{' '}
                                                        <span className="font-bold text-santa-green">
                                                            {option.guide}
                                                        </span>{' '}
                                                        para uma experiência em realidade aumentada
                                                    </p>

                                                    {/* AR Icon/Badge */}
                                                    <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-santa-red/10 rounded-full">
                                                        <span className="text-2xl">🎅</span>
                                                        <span className="text-sm font-semibold text-santa-red">
                                                            Experiência AR
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Decorative Corner */}
                                                <div className="absolute top-0 right-0 w-20 h-20 bg-santa-gold/20 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-300" />
                                            </motion.button>
                                        ))}
                                    </div>
                                </motion.div>
                            ) : (
                                // Confirmation View
                                <motion.div
                                    key="confirmation"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex flex-col items-center justify-center min-h-[60vh] px-8"
                                >
                                    {/* Large Santa Icon */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.2, type: 'spring', damping: 15 }}
                                        className="text-9xl mb-8"
                                    >
                                        🎅
                                    </motion.div>

                                    {/* Main Message */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-xl md:text-2xl font-medium text-white text-center mb-8 leading-relaxed max-w-3xl drop-shadow-lg"
                                    >
                                        {selectedOption.confirmationText}
                                    </motion.div>

                                    {/* Decorative Elements */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.6 }}
                                        className="mt-8 flex gap-4 text-4xl"
                                    >
                                        <span>✨</span>
                                        <span>🎄</span>
                                        <span>✨</span>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ARModal;

