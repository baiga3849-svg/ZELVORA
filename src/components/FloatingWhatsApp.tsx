import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, Check, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const FloatingWhatsApp: React.FC = () => {
  const { contactNumber } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const cleanPhone = '923379676813'; // international format for 03379676813

  const handleSendWhatsApp = (textToSend?: string) => {
    const finalMsg = textToSend || message || 'Hello ZELVORA, I am interested in placing an order.';
    const encoded = encodeURIComponent(finalMsg);
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank');
    setIsOpen(false);
    setMessage('');
  };

  const presetQuestions = [
    '✨ I want to place an order via Cash on Delivery',
    '📦 I need help tracking my package',
    '⌚ I have a question about Luxury Watches collection',
    '💬 Speak directly with a VIP Concierge'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* WhatsApp Mini Concierge Popover */}
      {isOpen && (
        <div
          id="whatsapp-chat-popup"
          className="mb-3 w-80 sm:w-96 bg-zinc-900 border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                  Z
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-700 rounded-full" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-none">ZELVORA VIP Concierge</h4>
                <p className="text-[11px] text-emerald-100 mt-1 flex items-center gap-1">
                  <span>Online now</span> • <span>+92 337 9676813</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-emerald-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-zinc-950/80 space-y-3 max-h-72 overflow-y-auto">
            <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-xs text-zinc-200 space-y-1 shadow-sm">
              <p className="font-medium text-amber-300">Welcome to ZELVORA! ✨</p>
              <p className="text-zinc-300">
                How may our personal concierge assist you today? You can place an order, ask about sizes, or request video demonstrations.
              </p>
              <span className="text-[10px] text-zinc-500 block text-right">Just now</span>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block px-1">
                Frequently Asked
              </span>
              {presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendWhatsApp(q)}
                  className="w-full text-left text-xs bg-zinc-900/90 hover:bg-emerald-950/40 hover:text-emerald-300 hover:border-emerald-500/40 text-zinc-300 border border-zinc-800/80 rounded-xl p-2.5 transition-all flex items-center justify-between group"
                >
                  <span className="truncate pr-2">{q}</span>
                  <Send className="w-3 h-3 opacity-0 group-hover:opacity-100 text-emerald-400 shrink-0 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Input & Direct Send */}
          <div className="p-3 bg-zinc-900 border-t border-zinc-800 flex items-center gap-2">
            <input
              id="whatsapp-custom-message-input"
              type="text"
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendWhatsApp()}
              placeholder="Type your WhatsApp message..."
              className="flex-1 bg-zinc-950 border border-zinc-700/70 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              id="whatsapp-popup-send-btn"
              onClick={() => handleSendWhatsApp()}
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-xl transition-all shadow-md flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Main Button */}
      <button
        id="floating-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white pl-3.5 pr-4 py-3 rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 cursor-pointer animate-float"
        title={`Chat with ZELVORA on WhatsApp: ${contactNumber}`}
      >
        {/* Pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping opacity-75 pointer-events-none" />

        {/* WhatsApp Icon */}
        <div className="relative z-10 w-7 h-7 rounded-full bg-white text-emerald-600 flex items-center justify-center font-bold">
          <MessageCircle className="w-4 h-4 fill-emerald-600" />
        </div>

        {/* Text */}
        <div className="flex flex-col items-start leading-none relative z-10">
          <span className="text-[10px] text-emerald-100 uppercase tracking-widest font-semibold">Instant Help</span>
          <span className="text-xs font-bold tracking-wide">WhatsApp Us</span>
        </div>
      </button>
    </div>
  );
};
