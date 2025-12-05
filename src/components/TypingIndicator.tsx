import React from 'react';
import { motion } from 'framer-motion';

const TypingIndicator: React.FC = () => {
    return (
        <div className="flex space-x-1 p-2 bg-white/50 rounded-2xl w-fit">
            {[0, 1, 2].map((dot) => (
                <motion.div
                    key={dot}
                    className="w-2 h-2 bg-santa-red rounded-full"
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: dot * 0.2,
                    }}
                />
            ))}
        </div>
    );
};

export default TypingIndicator;
