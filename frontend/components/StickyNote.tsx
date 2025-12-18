'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { StickyNote as StickyNoteIcon } from 'lucide-react';

interface NoteProps {
    id: number;
    title: string;
    content: string;
    position_x: number;
    position_y: number;
    color: string;
    onClick: () => void;
    onDragEnd: (id: number, x: number, y: number) => void;
    dragConstraintsRef: React.RefObject<Element>;
}

export function StickyNote({ id, title, content, position_x, position_y, color, onClick, onDragEnd, dragConstraintsRef }: NoteProps) {
    const isDragging = useRef(false);

    return (
        <motion.div
            drag
            dragConstraints={dragConstraintsRef}
            dragMomentum={false}
            initial={{ x: position_x, y: position_y }}
            onDragStart={() => {
                isDragging.current = true;
            }}
            onDragEnd={(event, info) => {
                onDragEnd(id, info.point.x, info.point.y);
                setTimeout(() => {
                    isDragging.current = false;
                }, 150);
            }}
            className={cn(
                "absolute w-48 h-48 p-4 rounded-lg shadow-lg cursor-pointer flex flex-col hover:scale-105 transition-transform duration-200",
            )}
            style={{ backgroundColor: color }}
            onClick={() => {
                if (!isDragging.current) {
                    onClick();
                }
            }}
        >
            <div className="font-bold border-b border-black/10 pb-2 mb-2 truncate text-gray-800">
                {title}
            </div>
            {/* Strip HTML tags for preview and truncate */}
            <div className="text-gray-700 text-sm overflow-hidden h-full line-clamp-6 break-words" dangerouslySetInnerHTML={{ __html: content }} />
        </motion.div>
    );
}
