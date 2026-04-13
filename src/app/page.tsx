'use client'

import { useState } from 'react'
import TasksPanel from '@/components/TasksPanel'
import CalendarPanel from '@/components/CalendarPanel'
import RemindersPanel from '@/components/RemindersPanel'
import UpgradeModal from '@/components/UpgradeModal'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'tasks' | 'calendar' | 'reminders'>('tasks')
  const [isPro, setIsPro] = useState(false)
  const [showUpgrade, setShowUpgrade] = useState(false)

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧠</span>
            <h1 className="text-xl font-bold text-white">Life Assistant</h1>
          </div>
          <div className="flex items-center gap-3">
            {isPro ? (
              <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full border border-yellow-500/30">
                ✨ PRO
              </span>
            ) : (
              <button
                onClick={() => setShowUpgrade(true)}
                className="bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Passer Pro — 5€/mois
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-4 pt-6">
        <div className="flex gap-1 bg-slate-800 rounded-xl p-1 w-fit">
          {(['tasks', 'calendar', 'reminders'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'tasks' && '✅ Tâches'}
              {tab === 'calendar' && '📅 Calendrier'}
              {tab === 'reminders' && '⏰ Rappels'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {activeTab === 'tasks' && (
          <TasksPanel isPro={isPro} onUpgrade={() => setShowUpgrade(true)} />
        )}
        {activeTab === 'calendar' && (
          <CalendarPanel isPro={isPro} onUpgrade={() => setShowUpgrade(true)} />
        )}
        {activeTab === 'reminders' && (
          <RemindersPanel isPro={isPro} onUpgrade={() => setShowUpgrade(true)} />
        )}
      </main>

      {showUpgrade && (
        <UpgradeModal
          onClose={() => setShowUpgrade(false)}
          onSuccess={() => { setIsPro(true); setShowUpgrade(false) }}
        />
      )}
    </div>
  )
}
