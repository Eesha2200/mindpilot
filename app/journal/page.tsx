'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function JournalPage() {
  const router = useRouter()
  const [entries, setEntries] = useState<any[]>([])
  const [isWriting, setIsWriting] = useState(false)
  const [entryText, setEntryText] = useState('')
  const [selectedMood, setSelectedMood] = useState('😐')

  // Load saved entries on start
  useEffect(() => {
    const saved = localStorage.getItem('journal_entries')
    if (saved) {
      setEntries(JSON.parse(saved))
    }
  }, [])

  // Save new entry
  const saveEntry = () => {
    if (!entryText.trim()) return

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      mood: selectedMood,
      content: entryText,
      preview: entryText.slice(0, 100)
    }

    const updated = [newEntry, ...entries]
    setEntries(updated)
    localStorage.setItem('journal_entries', JSON.stringify(updated))
    
    setIsWriting(false)
    setEntryText('')
    setSelectedMood('😐')
  }

  // Writing screen
  if (isWriting) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-sm mx-auto">
          <button onClick={() => setIsWriting(false)} className="text-2xl mb-4">←</button>
          
          <p className="text-gray-600 mb-2">{new Date().toLocaleDateString()}</p>
          
          <div className="flex gap-2 mb-4">
            {['😔', '😕', '😐', '🙂', '😊'].map(emoji => (
              <button
                key={emoji}
                onClick={() => setSelectedMood(emoji)}
                className={`text-2xl p-2 rounded-full ${selectedMood === emoji ? 'bg-teal-100 ring-2 ring-teal-600' : ''}`}
              >
                {emoji}
              </button>
            ))}
          </div>
          
          <textarea
            value={entryText}
            onChange={(e) => setEntryText(e.target.value)}
            placeholder="What's on your mind today? No judgment. Just write."
            className="w-full h-64 p-4 border rounded-2xl mb-4"
          />
          
          <button onClick={saveEntry} className="bg-teal-600 text-white p-3 rounded-2xl w-full">
            Save Entry
          </button>
        </div>
      </div>
    )
  }

  // Main journal screen
  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-sm mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Your Journal</h1>
            <p className="text-sm text-gray-500">{entries.length} entries</p>
          </div>
          <button onClick={() => setIsWriting(true)} className="bg-teal-600 text-white px-4 py-2 rounded-2xl">
            + New
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📓</div>
            <p className="text-gray-500">No entries yet.</p>
            <button onClick={() => setIsWriting(true)} className="text-teal-600 mt-2">
              Write your first entry →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map(entry => (
              <div key={entry.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold">{entry.date}</span>
                  <span className="text-2xl">{entry.mood}</span>
                </div>
                <p className="text-gray-600 text-sm">{entry.preview}...</p>
              </div>
            ))}
          </div>
        )}

        {/* Back button */}
        <button onClick={() => router.back()} className="fixed bottom-4 left-4 bg-gray-800 text-white p-3 rounded-full">
          ← Back
        </button>
      </div>
    </div>
  )
}