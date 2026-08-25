import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { contactNumber, contactEmail, brandName, addToast } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Product Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setSubmitted(true);
    addToast('Inquiry Received', `Thank you ${formData.name}. Our concierge will reply within 2 hours.`, 'success');
  };

  const handleWhatsAppRedirect = () => {
    const text = `*ZELVORA CUSTOMER INQUIRY*\n` +
      `*Name:* ${formData.name || 'Guest'}\n` +
      `*Phone:* ${formData.phone || 'N/A'}\n` +
      `*Subject:* ${formData.subject}\n` +
      `*Message:* ${formData.message || 'I have a question regarding ZELVORA products.'}`;

    window.open(`https://wa.me/923379676813?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1 rounded-sm text-[#D4AF37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>24/7 VIP Concierge Support</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-serif italic font-light text-white tracking-tight"
          >
            Connect With ZELVORA
          </h1>
          <p className="text-xs sm:text-sm text-white/50 font-light">
            Have questions about product sizing, custom orders, or order dispatch status? Our dedicated executive team is at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Contact Information Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* WhatsApp Direct Highlight Box */}
            <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-sm bg-[#0A0A0A] border border-white/10 text-emerald-400">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif italic font-light text-white text-base">Direct WhatsApp Chat</h3>
                  <p className="text-xs text-emerald-400 font-light">Instant response in &lt; 5 minutes</p>
                </div>
              </div>

              <p className="text-xs text-white/60 font-light leading-relaxed">
                Connect directly with our sales representative for quick order placement, live product videos, and delivery tracking.
              </p>

              <a
                href="https://wa.me/923379676813"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#181818] hover:bg-[#222222] border border-white/10 text-white font-bold py-3 px-4 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp: {contactNumber}</span>
              </a>
            </div>

            {/* Email & Phone Details Card */}
            <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-6 text-xs">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-sm bg-[#0A0A0A] border border-white/10 text-[#D4AF37] mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">Helpline & WhatsApp</span>
                  <a href={`tel:${contactNumber}`} className="text-white font-bold text-sm hover:text-[#D4AF37] transition-colors">
                    {contactNumber}
                  </a>
                  <p className="text-white/40 mt-0.5 text-[11px] font-light">Available Mon - Sun: 9:00 AM - 11:00 PM PKT</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-sm bg-[#0A0A0A] border border-white/10 text-[#D4AF37] mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">Official Email</span>
                  <a href={`mailto:${contactEmail}`} className="text-white font-bold text-sm hover:text-[#D4AF37] transition-colors">
                    {contactEmail}
                  </a>
                  <p className="text-white/40 mt-0.5 text-[11px] font-light">For orders, partnerships, and support</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-sm bg-[#0A0A0A] border border-white/10 text-[#D4AF37] mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">Operating Schedule</span>
                  <span className="text-white font-bold block text-sm">24/7 Digital Concierge</span>
                  <p className="text-white/40 mt-0.5 text-[11px] font-light">Orders processed & dispatched 7 days a week</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-sm bg-[#151515] border border-white/10 space-y-6">
            <div>
              <h2 className="text-xl font-serif italic font-light text-white">Send Us a Direct Message</h2>
              <p className="text-xs text-white/40 mt-1 font-light">
                Fill in the details below and we will contact you directly via Email and WhatsApp.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center bg-[#0D0D0D] rounded-sm border border-emerald-500/30 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-serif italic font-light text-white">Inquiry Dispatched Successfully</h3>
                <p className="text-xs text-white/50 font-light max-w-md mx-auto">
                  Thank you for contacting ZELVORA. Our team has received your message and will respond promptly to <strong className="text-white">{formData.email}</strong> or WhatsApp.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-white hover:bg-[#D4AF37] text-black text-xs font-bold px-5 py-2 rounded-sm uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Lubna Mariyam"
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">WhatsApp / Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="03379676813"
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                    >
                      <option value="General Product Inquiry">General Product Inquiry</option>
                      <option value="Order Status & Tracking">Order Status & Tracking</option>
                      <option value="Wholesale & Dropshipping">Wholesale & Dropshipping</option>
                      <option value="Returns & Replacements">Returns & Replacements</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type your question or request here..."
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-white hover:bg-[#D4AF37] text-black font-bold py-3.5 rounded-sm text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppRedirect}
                    className="flex-1 bg-[#151515] hover:bg-[#202020] border border-white/15 text-white font-bold py-3.5 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
