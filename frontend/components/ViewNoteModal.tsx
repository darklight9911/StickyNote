'use client';

import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ViewNoteModalProps {
    isOpen: boolean;
    onClose: () => void;
    note: {
        title: string;
        content: string;
        color: string;
        created_at: string;
    } | null;
}

export function ViewNoteModal({ isOpen, onClose, note }: ViewNoteModalProps) {
    if (!isOpen || !note) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="absolute inset-0 z-50 flex flex-col overflow-y-auto"
                style={{ backgroundColor: note.color }} // Full screen background matches note color
            >
                <div className="w-full min-h-full p-8 relative flex flex-col">
                    <button
                        onClick={onClose}
                        className="self-end mb-4 p-3 hover:bg-black/10 rounded-full transition-colors"
                    >
                        <X size={32} className="text-gray-900" />
                    </button>

                    <div className="flex-1 bg-white/30 backdrop-blur-sm rounded-3xl p-12 shadow-sm border border-white/20 whitespace-normal break-words">
                        <h2 className="text-5xl font-bold mb-8 text-gray-900 leading-tight break-words">{note.title}</h2>

                        {/* Render Rich Text Content */}
                        <div
                            className="prose max-w-none text-gray-800 text-xl leading-relaxed break-words [&>p]:mb-4"
                            dangerouslySetInnerHTML={{ __html: note.content }}
                        />
                    </div>

                    <div className="mt-8 text-center text-gray-700 font-medium opacity-60 pb-8">
                        Created on: {new Date(note.created_at).toLocaleString()}
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
