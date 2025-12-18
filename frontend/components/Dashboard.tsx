'use client';

import { useState, useEffect, useRef } from 'react';
import { Sidebar } from './Sidebar';
import { StickyNote } from './StickyNote';
import { ViewNoteModal } from './ViewNoteModal';
import { AddNoteModal } from './AddNoteModal';
import { Settings, Plus } from 'lucide-react';

interface Note {
    id: number;
    title: string;
    content: string;
    position_x: number;
    position_y: number;
    color: string;
    created_at: string;
}

const API_URL = 'http://localhost:8000';

export function Dashboard() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [selectedNote, setSelectedNote] = useState<Note | null>(null);
    const [backgroundColor, setBackgroundColor] = useState('#f3f4f6'); // Default gray-100
    const [isBgPickerOpen, setIsBgPickerOpen] = useState(false);

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const res = await fetch(`${API_URL}/notes/`);
            const data = await res.json();
            setNotes(data);
        } catch (error) {
            console.error("Failed to fetch notes:", error);
        }
    };

    const handleAddNote = async (title: string, content: string, color: string) => {
        try {
            // Default position center-ish via random scatter
            const position_x = Math.random() * (window.innerWidth - 400) + 100;
            const position_y = Math.random() * (window.innerHeight - 200) + 50;

            const res = await fetch(`${API_URL}/notes/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content, color, position_x, position_y }),
            });
            const newNote = await res.json();
            setNotes([...notes, newNote]);
        } catch (error) {
            console.error("Failed to add note:", error);
        }
    };

    const handleUpdatePosition = async (id: number, x: number, y: number) => {
        try {
            await fetch(`${API_URL}/notes/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ position_x: x, position_y: y }),
            });
            // Optionally update local state if needed strictly, but drag keeps visual state mostly
        } catch (error) {
            console.error("Failed to update position:", error);
        }
    };

    const constraintsRef = useRef<HTMLDivElement>(null);
    const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden" style={{ backgroundColor }}>
            <Sidebar notes={notes} onNoteClick={setSelectedNote} />

            <div className="flex-1 relative h-full" ref={constraintsRef}>
                {/* Background Control */}
                <div className="absolute top-4 right-4 z-40">
                    <button
                        onClick={() => setIsBgPickerOpen(!isBgPickerOpen)}
                        className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                    >
                        <Settings className="text-gray-700" />
                    </button>
                    {isBgPickerOpen && (
                        <div className="absolute top-12 right-0 bg-white p-3 rounded-lg shadow-xl border border-gray-100 w-48">
                            <h3 className="text-sm font-semibold mb-2 text-gray-700">Background Color</h3>
                            <input
                                type="color"
                                value={backgroundColor}
                                onChange={(e) => setBackgroundColor(e.target.value)}
                                className="w-full h-10 cursor-pointer rounded border border-gray-200"
                            />
                        </div>
                    )}
                </div>

                {/* Notes Area */}
                {notes.map((note) => (
                    <StickyNote
                        key={note.id}
                        {...note}
                        onClick={() => setSelectedNote(note)}
                        onDragEnd={handleUpdatePosition}
                        dragConstraintsRef={constraintsRef}
                    />
                ))}

                {/* Floating Action Button */}
                <button
                    onClick={() => setIsAddNoteModalOpen(true)}
                    className="absolute bottom-8 right-8 bg-black text-white p-4 rounded-full shadow-2xl hover:bg-gray-800 hover:scale-110 transition-all z-40 flex items-center justify-center"
                    aria-label="Add Note"
                >
                    <Plus size={32} />
                </button>

                <ViewNoteModal
                    isOpen={!!selectedNote}
                    onClose={() => setSelectedNote(null)}
                    note={selectedNote}
                />
            </div>

            <AddNoteModal
                isOpen={isAddNoteModalOpen}
                onClose={() => setIsAddNoteModalOpen(false)}
                onAddNote={handleAddNote}
            />
        </div>
    );
}
