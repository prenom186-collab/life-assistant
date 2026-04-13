'use client'

import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, addMonths, subMonths } from 'date-fns'
import { fr } from 'date-fns/locale'

interface Event {
  id: string
  title: string
  date: Date
  color: string
}

export default function CalendarPanel({ isPro, onUpgrade }: { isPro: boolean; onUpgrade: () => void }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [events, setEvents] = useState<Event[]>([
    { id: '1', title: 'Réunion équipe', date: new Date(), color: 'sky' },
  ])
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [newEvent, setNewEvent] = useState('')

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  })

  const getEventsForDay = (day: Date) => events.filter(e => isSameDay(e.date, day))

  const addEvent = () => {
    if (!selectedDate || !newEvent.trim()) return
    if (!isPro && events.length >= 3) { onUpgrade(); return }
    setEvents([...events, {
      id: Date.now().toString(),
      title: newEvent.trim(),
      date: selectedDate,
      color: 'sky'
    }])
    setNewEvent('')
  }

  return (
    <div className="space-y-4">
      {/* Month navigation */}
      <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="text-slate-400 hover:text-white text-xl px-2">‹</button>
          <h2 className="text-white font-semibold capitalize">
            {format(currentMonth, 'MMMM yyyy', { locale: fr })}
          </h2>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="text-slate-400 hover:text-white text-xl px-2">›</button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(d => (
            <div key={d} className="text-center text-xs text-slate-500 font-medium py-1">{d}</div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for first week offset */}
          {Array.from({ length: (new Date(days[0]).getDay() + 6) % 7 }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {days.map(day => {
            const dayEvents = getEventsForDay(day)
            const isSelected = selectedDate && isSameDay(day, selectedDate)
            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`relative aspect-square rounded-lg flex flex-col items-center justify-start pt-1 text-sm transition-all ${
                  isToday(day) ? 'bg-sky-600 text-white font-bold' :
                  isSelected ? 'bg-slate-600 text-white' :
                  'hover:bg-slate-700 text-slate-300'
                }`}
              >
                <span>{format(day, 'd')}</span>
                {dayEvents.length > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-0.5" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Add event */}
      {selectedDate && (
        <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
          <p className="text-slate-400 text-sm mb-3">
            Ajouter un événement le <strong className="text-white">{format(selectedDate, 'd MMMM', { locale: fr })}</strong>
          </p>
          <div className="flex gap-3">
            <input
              value={newEvent}
              onChange={e => setNewEvent(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addEvent()}
              placeholder="Titre de l'événement..."
              className="flex-1 bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button onClick={addEvent} className="bg-sky-600 hover:bg-sky-500 text-white px-5 py-2 rounded-lg font-semibold transition-colors">
              Ajouter
            </button>
          </div>
        </div>
      )}

      {/* Upcoming events */}
      <div className="space-y-2">
        {events.sort((a, b) => a.date.getTime() - b.date.getTime()).map(event => (
          <div key={event.id} className="flex items-center gap-3 bg-slate-800 rounded-xl p-3 border border-slate-700">
            <span className="text-sky-400 text-lg">📅</span>
            <div>
              <p className="text-white text-sm font-medium">{event.title}</p>
              <p className="text-slate-500 text-xs">{format(event.date, 'd MMMM yyyy', { locale: fr })}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
