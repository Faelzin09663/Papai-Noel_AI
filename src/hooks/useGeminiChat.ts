import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT_INITIAL, SYSTEM_PROMPT_GIFT, SYSTEM_PROMPT_GOODBYE } from '../lib/constants';

export interface Message {
    id: string;
    role: 'user' | 'santa';
    text: string;
    timestamp: number;
}

export const useGeminiChat = (apiKey: string) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [turnCount, setTurnCount] = useState(0);
    const [userName, setUserName] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const hasInitialized = useRef(false);

    // Initialize GenAI only once or when apiKey changes
    const model = useMemo(() => {
        if (!apiKey) return null;
        try {
            const genAI = new GoogleGenerativeAI(apiKey);
            return genAI.getGenerativeModel({
                model: "gemini-2.5-flash" // Using a valid model name
            });
        } catch (e) {
            console.error("Failed to initialize Gemini:", e);
            return null;
        }
    }, [apiKey]);

    // Load user name from local storage on mount
    useEffect(() => {
        if (hasInitialized.current) return;
        hasInitialized.current = true;

        const storedName = localStorage.getItem('santa_app_user_name');
        if (storedName) {
            setUserName(storedName);
            addMessage({
                id: 'init-1',
                role: 'santa',
                text: `Ho ho ho! ${storedName}, que bom te ver de novo! Como você tem se comportado?`,
                timestamp: Date.now(),
            });
        } else {
            addMessage({
                id: 'init-0',
                role: 'santa',
                text: "Ho ho ho! Feliz Natal! Eu sou o Papai Noel. Qual é o seu nome, pequena criança?",
                timestamp: Date.now(),
            });
        }
    }, []);

    const addMessage = (msg: Message) => {
        setMessages((prev) => [...prev, msg]);
    };

    const sendMessage = useCallback(async (text: string) => {
        if (!text.trim()) return;
        if (!model) {
            setError("Erro de configuração: Chave de API inválida ou modelo não inicializado.");
            return;
        }

        // User message
        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            text,
            timestamp: Date.now(),
        };
        addMessage(userMsg);
        setIsLoading(true);
        setError(null);

        // Handle name setting if not set
        let currentName = userName;
        if (!currentName) {
            currentName = text.trim();
            setUserName(currentName);
            localStorage.setItem('santa_app_user_name', currentName);
        }

        try {
            // Construct prompt history
            let prompt = SYSTEM_PROMPT_INITIAL;

            // Inject logic based on turns
            if (turnCount === 3) {
                prompt += `\n${SYSTEM_PROMPT_GIFT}`;
            } else if (turnCount >= 5) {
                prompt += `\n${SYSTEM_PROMPT_GOODBYE}`;
            }

            // Add conversation history (last 10 messages to keep context but save tokens)
            const history = messages.slice(-10).map(m => `${m.role === 'user' ? 'Child' : 'Santa'}: ${m.text}`).join('\n');
            const fullPrompt = `${prompt}\n\nCurrent conversation:\n${history}\nChild: ${text}\nSanta:`;

            // Timeout promise
            const timeoutPromise = new Promise((_, reject) => 
                setTimeout(() => reject(new Error("Timeout")), 30000)
            );

            const result: any = await Promise.race([
                model.generateContent(fullPrompt),
                timeoutPromise
            ]);

            const response = result.response;
            const textResponse = response.text();

            const santaMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'santa',
                text: textResponse,
                timestamp: Date.now(),
            };
            addMessage(santaMsg);
            setTurnCount(prev => prev + 1);

        } catch (err: any) {
            console.error("Gemini API Error:", err);
            let errorMessage = "O Papai Noel está comendo biscoitos e não ouviu direito. Tente novamente!";
            
            if (err.message === "Timeout") {
                errorMessage = "O Papai Noel demorou muito para responder. Tente novamente.";
            } else if (err.message?.includes("404") || err.message?.includes("not found")) {
                errorMessage = "Erro interno: Modelo de IA não encontrado. Contate o suporte.";
            }

            setError(errorMessage);
            addMessage({
                id: (Date.now() + 1).toString(),
                role: 'santa',
                text: "Ho ho ho... Minha conexão com o Polo Norte falhou por um instante. Pode repetir?",
                timestamp: Date.now(),
            });
        } finally {
            setIsLoading(false);
        }
    }, [model, messages, turnCount, userName]);

    const resetChat = () => {
        localStorage.removeItem('santa_app_user_name');
        setUserName(null);
        setMessages([]);
        setTurnCount(0);
        // We don't reload here to avoid full page refresh if not needed, 
        // but App.tsx handles reload if desired.
    };

    return {
        messages,
        isLoading,
        sendMessage,
        userName,
        resetChat,
        error
    };
};
