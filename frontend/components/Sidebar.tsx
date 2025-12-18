'use client';

interface Note {
    id: number;
    title: string;
    content: string;
    color: string;
    created_at: string;
    position_x: number;
    position_y: number;
}

interface SidebarProps {
    notes: Note[];
    onNoteClick: (note: Note) => void;
}

export function Sidebar({ notes, onNoteClick }: SidebarProps) {
    return (
        <div className="w-80 bg-white border-r border-gray-200 h-screen flex flex-col shadow-xl z-20">
            <div className="p-6 border-b border-gray-200 bg-gray-50">
                <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    StickyNote
                </h1>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-2 px-2">Dashboard</h2>
                    {/* Dashboard link could be here if we had distinct routes */}
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-gray-700 mb-2 px-2">Notes</h2>
                    <div className="space-y-2">
                        {notes.length === 0 && (
                            <p className="text-gray-400 text-sm px-2">No notes yet.</p>
                        )}
                        {notes.map((note, index) => (
                            <button
                                key={note.id}
                                onClick={() => onNoteClick(note)}
                                className="w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200 group flex items-center gap-2"
                            >
                                <span className="text-gray-400 font-mono text-xs w-5">{index + 1}.</span>
                                <span className="font-medium text-gray-700 truncate text-sm">{note.title}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <div className="p-4 border-t border-gray-200 text-center text-xs text-gray-400">
                StickyNote App © 2025
            </div>
        </div>
    );
}
