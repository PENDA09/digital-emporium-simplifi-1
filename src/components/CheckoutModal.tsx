import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Smartphone, CheckCircle2, Loader2, ShieldCheck, Lock, ArrowRight, QrCode, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface CheckoutModalProps {
  total: number;
  onClose: () => void;
  onSuccess: () => void;
}

type PaymentMethod = 'wave' | 'orange' | 'card';
type Step = 'method' | 'processing' | 'success';

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ total, onClose, onSuccess }) => {
  const [method, setMethod] = useState<PaymentMethod>('wave');
  const [step, setStep] = useState<Step>('method');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cardData, setCardData] = useState({ name: '', number: '', expiry: '', cvc: '' });

  const handlePay = () => {
    if (method !== 'card' && !phoneNumber) {
      toast.error('Veuillez entrer votre numéro de téléphone');
      return;
    }
    
    setStep('processing');
    
    // Simulate payment processing / redirection to "payment link"
    setTimeout(() => {
      setStep('success');
      toast.success('Paiement validé avec succès !');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-neutral-950/80 backdrop-blur-xl"
      />
      
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {step === 'method' && (
            <motion.div 
              key="method"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-full max-h-[90vh]"
            >
              <div className="p-8 pb-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Lock className="w-3 h-3 text-indigo-600" />
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Paiement Sécurisé</span>
                  </div>
                  <h2 className="text-3xl font-black text-neutral-900 tracking-tight">Paiement</h2>
                </div>
                <button onClick={onClose} className="p-3 hover:bg-neutral-100 rounded-2xl transition-all">
                  <X className="w-6 h-6 text-neutral-900" />
                </button>
              </div>

              <div className="px-8 pb-8 overflow-y-auto">
                <div className="mb-8">
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Mode de Paiement</p>
                  <div className="grid grid-cols-3 gap-4">
                    {(['wave', 'orange', 'card'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMethod(m)}
                        className={`relative flex flex-col items-center justify-center p-5 rounded-[1.5rem] border-2 transition-all ${
                          method === m 
                            ? 'border-indigo-600 bg-indigo-50/50' 
                            : 'border-neutral-100 hover:border-neutral-200 bg-neutral-50/30'
                        }`}
                      >
                        {m === 'wave' && (
                          <>
                            <div className="w-12 h-12 bg-[#1DA1F2] rounded-xl flex items-center justify-center text-white font-black text-[10px] mb-3 shadow-lg shadow-blue-200">WAVE</div>
                            <span className="text-[10px] font-black uppercase">Wave</span>
                          </>
                        )}
                        {m === 'orange' && (
                          <>
                            <div className="w-12 h-12 bg-[#FF7900] rounded-xl flex items-center justify-center text-white font-black text-[10px] mb-3 shadow-lg shadow-orange-200">OM</div>
                            <span className="text-[10px] font-black uppercase tracking-tighter">Orange</span>
                          </>
                        )}
                        {m === 'card' && (
                          <>
                            <div className="w-12 h-12 bg-neutral-900 rounded-xl flex items-center justify-center text-white mb-3 shadow-lg shadow-neutral-200">
                              <CreditCard className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-black uppercase">Carte</span>
                          </>
                        )}
                        {method === m && (
                          <div className="absolute top-2 right-2 w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Détails de facturation</p>
                  {method === 'card' ? (
                    <div className="space-y-4">
                      <input 
                        type="text" 
                        placeholder="Nom complet sur la carte" 
                        className="w-full px-6 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-medium"
                        value={cardData.name}
                        onChange={(e) => setCardData({...cardData, name: e.target.value})}
                      />
                      <input 
                        type="text" 
                        placeholder="Numéro de carte" 
                        className="w-full px-6 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-medium"
                        value={cardData.number}
                        onChange={(e) => setCardData({...cardData, number: e.target.value})}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input 
                          type="text" 
                          placeholder="MM / YY" 
                          className="w-full px-6 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-medium"
                          value={cardData.expiry}
                          onChange={(e) => setCardData({...cardData, expiry: e.target.value})}
                        />
                        <input 
                          type="text" 
                          placeholder="CVC" 
                          className="w-full px-6 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-medium"
                          value={cardData.cvc}
                          onChange={(e) => setCardData({...cardData, cvc: e.target.value})}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative group">
                      <Smartphone className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 group-focus-within:text-indigo-600 transition-colors" />
                      <input 
                        type="tel" 
                        placeholder="Votre numéro de mobile" 
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full pl-14 pr-6 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-bold text-lg" 
                      />
                      <p className="mt-2 text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
                        {method === 'wave' ? 'Un lien de paiement Wave vous sera envoyé.' : 'Confirmez la transaction sur votre mobile.'}
                      </p>
                    </div>
                  )}
                </div>

                <div className="bg-neutral-900 rounded-[2rem] p-8 text-white shadow-2xl">
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <p className="text-neutral-400 text-xs font-bold uppercase tracking-widest mb-1">Montant Total</p>
                      <p className="text-4xl font-black tracking-tighter">{total.toLocaleString()} <span className="text-sm">FCFA</span></p>
                    </div>
                    <ShieldCheck className="w-10 h-10 text-indigo-500 opacity-50" />
                  </div>
                  <button 
                    onClick={handlePay}
                    className="w-full py-5 bg-white text-neutral-900 font-black rounded-2xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-3 active:scale-[0.98] relative overflow-hidden group"
                  >
                    <span className="relative z-10">Procéder au paiement</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div 
              key="processing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="p-16 text-center"
            >
              <div className="relative w-32 h-32 mx-auto mb-10">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-100" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-4 border-t-indigo-600 border-r-transparent border-b-transparent border-l-transparent"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  {method === 'card' ? <CreditCard className="w-10 h-10 text-indigo-600" /> : <QrCode className="w-10 h-10 text-indigo-600" />}
                </div>
              </div>
              <h3 className="text-2xl font-black text-neutral-900 mb-4">Traitement en cours...</h3>
              <p className="text-neutral-500 max-w-xs mx-auto mb-8">
                {method === 'wave' 
                  ? "Nous générons votre lien de paiement sécurisé. Veuillez patienter."
                  : "Veuillez confirmer la transaction sur votre application mobile."}
              </p>
              <div className="flex items-center justify-center gap-2 px-4 py-2 bg-neutral-50 rounded-full w-fit mx-auto">
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">Communication sécurisée</span>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-16 text-center"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12 }}
                className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10"
              >
                <CheckCircle2 className="w-12 h-12" />
              </motion.div>
              <h2 className="text-4xl font-black text-neutral-900 mb-6 tracking-tight">Paiement Reçu !</h2>
              <p className="text-neutral-500 mb-12 max-w-sm mx-auto leading-relaxed">
                Votre commande a été validée avec succès. Vous recevrez vos liens de téléchargement par e-mail dans quelques instants.
              </p>
              <div className="space-y-4">
                <button 
                  onClick={onSuccess}
                  className="w-full py-5 bg-neutral-900 text-white font-black rounded-2xl hover:bg-indigo-600 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
                >
                  Accéder à mes produits
                  <ExternalLink className="w-5 h-5" />
                </button>
                <button 
                  onClick={onClose}
                  className="text-sm font-black text-neutral-400 uppercase tracking-widest hover:text-indigo-600 transition-colors"
                >
                  Retour à la boutique
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};