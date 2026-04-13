'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface Reminder {
  id: string
  text: string
  datetime: string
  done: boolean
}

export default function RemindersPanel({ isPro, onUpgrade }: { isPro: boolean; onUpgrade: () => void }) {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [text, setText] = useState('')
  const [datetime, setDatetime] = useState('')

  const addReminder = () => {
    if (!text.trim() || !datetime) return
    if (!isPro && reminders.length >= 3) { onUpgrade(); return }
    setReminders([...reminders, {
      id: Date.now().toString(),
      text: text.trim(),
      datetime,
      done: false
    }])
    setText('')
    setDatetime('')
  }

  const toggle = (id: string) => setReminders(reminders.map(r => r.id === id ? { ...r, done: !r.done } : r))
  const remove = (id: string) => setReminders(reminders.filter(r => r.id !== id))

  return (
    <div className="space-y-4">
      <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
        <div className="flex gap-3 flex-wrap">
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Rappel : prendre médicaments..."
            className="flex-1 min-w-0 bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="datetime-local"
            value={datetime}
            onChange={e => setDatetime(e.target.value)}
            className="bg-slate-700 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            onClick={addReminder}
            className="bg-sky-600 hover:bg-sky-500 text-white px-5 py-2 rounded-lg font-semibold transition-colors"
          >
            Ajouter
          </button>
        </div>
        {!isPro && (
          <p className="text-slate-500 text-xs mt-2">
            Plan gratuit : {reminders.length}/3 rappels.{' '}
            <button onClick={onUpgrade} className="text-sky-400 hover:underline">Passer Pro</button> pour illimité.
          </p>
        )}
      </div>

      <div className="space-y-2">
        {reminders.length === 0 && (
          <div className="text-center text-slate-500 py-12">Aucun rappel. Ajoutez-en un ! ⏰</div>
        )}
        {reminders.sort((a, b) => a.datetime.localeCompare(b.datetime)).map(r => (
          <div key={r.id} className={`flex items-center gap-3 bg-slate-800 rounded-xl p-4 border border-slate-700 group ${r.done ? 'opacity-50' : ''}`}>
            <button
              onClick={() => toggle(r.id)}
              className={`w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all ${r.done ? 'bg-sky-500 border-sky-500' : 'border-slate-500 hover:border-sky-400'}`}
            >
              {r.done && <span className="flex items-center justify-center text-white text-xs">✓</span>}
            </button>
            <div className="flex-1">
              <p className={`font-medium ${r.done ? 'line-through text-slate-500' : 'text-white'}`}>{r.text}</p>
              <p className="text-slate-500 text-xs">
                {r.datetime ? format(new Date(r.datetime), "d MMMM yyyy 'à' HH:mm", { locale: fr }) : ''}
              </p>
            </div>
            <button onClick={() => remove(r.id)} className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 text-lg">×</button>
          </div>
        ))}
      </div>
    </div>
  )
}
