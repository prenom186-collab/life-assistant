'use client'

export default function UpgradeModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl border border-slate-600 p-8 max-w-md w-full shadow-2xl">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">✨</div>
          <h2 className="text-2xl font-bold text-white mb-2">Passez à Pro</h2>
          <p className="text-slate-400">Débloquez tout le potentiel de votre assistant</p>
        </div>

        <div className="space-y-3 mb-6">
          {[
            '✅ Tâches illimitées',
            '📅 Événements calendrier illimités',
            '⏰ Rappels illimités',
            '🤖 Suggestions IA prioritaires',
            '🔔 Notifications push',
            '☁️ Sync multi-appareils',
          ].map(feature => (
            <div key={feature} className="flex items-center gap-3 text-slate-200">
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="bg-slate-700/50 rounded-xl p-4 text-center mb-6">
          <p className="text-3xl font-bold text-white">5€<span className="text-lg font-normal text-slate-400">/mois</span></p>
          <p className="text-slate-400 text-sm mt-1">Annulable à tout moment</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={onSuccess}
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-xl transition-colors text-lg"
          >
            Commencer mon essai gratuit
          </button>
          <button
            onClick={onClose}
            className="w-full text-slate-400 hover:text-white py-2 transition-colors text-sm"
          >
            Continuer en gratuit
          </button>
        </div>
      </div>
    </div>
  )
}
