'use client'

import { useState } from 'react'

interface Task {
  id: string
  text: string
  done: boolean
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
}

const FREE_LIMIT = 3

export default function TasksPanel({ isPro, onUpgrade }: { isPro: boolean; onUpgrade: () => void }) {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Appeler le médecin', done: false, priority: 'high', createdAt: new Date() },
    { id: '2', text: 'Faire les courses', done: false, priority: 'medium', createdAt: new Date() },
  ])
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')

  const addTask = () => {
    if (!input.trim()) return
    if (!isPro && tasks.length >= FREE_LIMIT) {
      onUpgrade()
      return
    }
    setTasks([...tasks, {
      id: Date.now().toString(),
      text: input.trim(),
      done: false,
      priority,
      createdAt: new Date()
    }])
    setInput('')
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const priorityColor = {
    high: 'text-red-400 bg-red-400/10 border-red-400/30',
    medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
    low: 'text-green-400 bg-green-400/10 border-green-400/30',
  }

  return (
    <div className="space-y-4">
      {/* Add task */}
      <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
        <div className="flex gap-3">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            placeholder="Nouvelle tâche..."
            className="flex-1 bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-sky-500"
          />
          <select
            value={priority}
            onChange={e => setPriority(e.target.value as any)}
            className="bg-slate-700 rounded-lg px-3 py-2 text-slate-300 outline-none"
          >
            <option value="high">🔴 Haute</option>
            <option value="medium">🟡 Moyenne</option>
            <option value="low">🟢 Basse</option>
          </select>
          <button
            onClick={addTask}
            className="bg-sky-600 hover:bg-sky-500 text-white px-5 py-2 rounded-lg font-semibold transition-colors"
          >
            Ajouter
          </button>
        </div>
        {!isPro && (
          <p className="text-slate-500 text-xs mt-2">
            Plan gratuit : {tasks.length}/{FREE_LIMIT} tâches.{' '}
            <button onClick={onUpgrade} className="text-sky-400 hover:underline">Passer Pro</button> pour illimité.
          </p>
        )}
      </div>

      {/* Task list */}
      <div className="space-y-2">
        {tasks.length === 0 && (
          <div className="text-center text-slate-500 py-12">Aucune tâche. Ajoutez-en une ! 🎯</div>
        )}
        {tasks.map(task => (
          <div
            key={task.id}
            className={`flex items-center gap-3 bg-slate-800 rounded-xl p-4 border border-slate-700 group transition-opacity ${task.done ? 'opacity-50' : ''}`}
          >
            <button
              onClick={() => toggleTask(task.id)}
              className={`w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all ${
                task.done ? 'bg-sky-500 border-sky-500' : 'border-slate-500 hover:border-sky-400'
              }`}
            >
              {task.done && <span className="flex items-center justify-center text-white text-xs">✓</span>}
            </button>
            <span className={`flex-1 ${task.done ? 'line-through text-slate-500' : 'text-white'}`}>
              {task.text}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityColor[task.priority]}`}>
              {task.priority === 'high' ? 'Haute' : task.priority === 'medium' ? 'Moyenne' : 'Basse'}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 text-lg"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
