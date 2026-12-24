"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, X, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function AIPopup() {
  const [isOpen, setIsOpen] = useState(false);

  // Fermer avec Échap
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Bloquer le scroll du body quand le popup est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* Bouton flottant */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring" }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-32 right-6 md:right-8 z-40 p-4 bg-purple-600 text-white rounded-full shadow-lg shadow-purple-500/30 hover:bg-purple-500 transition-all group"
        aria-label="Découvrir l'IA"
      >
        <Brain className="h-6 w-6 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
      </motion.button>

      {/* Modale */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          >
            {/* Contenu du popup avec scroll interne */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background border border-purple-500/30 rounded-3xl shadow-2xl shadow-purple-500/20"
            >
              
              {/* Effet tunnel (caché sur mobile pour éviter le débordement) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute border border-purple-500/20 rounded-full"
                    initial={{ width: 0, height: 0, opacity: 0 }}
                    animate={{ 
                      width: ["0%", "100%"], 
                      height: ["0%", "100%"], 
                      opacity: [0, 0.5, 0] 
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      delay: i * 0.8,
                      ease: "easeOut"
                    }}
                    style={{ 
                      aspectRatio: "1/1", 
                      maxWidth: "800px", 
                      maxHeight: "800px" 
                    }}
                  />
                ))}
                <div className="absolute w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full" />
              </div>

              {/* Bouton fermer (fixe en haut à droite) */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-muted transition-colors"
                aria-label="Fermer"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Contenu */}
              <div className="relative z-10 p-6 md:p-12">
                
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-bold uppercase tracking-wider rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Sparkles className="h-3 w-3" />
                  Innovation
                </div>

                <h2 className="text-2xl md:text-5xl font-bold tracking-tight mb-6">
                  L'<span className="text-purple-400">Intelligence Artificielle</span> au service de vos projets.
                </h2>

                <p className="text-base md:text-lg text-muted-foreground mb-8">
                  Au-delà du développement web, j'explore l'IA pour automatiser vos processus, analyser vos données et créer des expériences uniques.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
                  <div className="p-4 bg-muted/20 border border-border/50 rounded-xl">
                    <Brain className="h-6 w-6 text-purple-400 mb-3" />
                    <h3 className="font-bold mb-1">Intégration d'API</h3>
                    <p className="text-sm text-muted-foreground">OpenAI, Gemini, Claude...</p>
                  </div>
                  <div className="p-4 bg-muted/20 border border-border/50 rounded-xl">
                    <Sparkles className="h-6 w-6 text-purple-400 mb-3" />
                    <h3 className="font-bold mb-1">Prompt Engineering</h3>
                    <p className="text-sm text-muted-foreground">Conception de prompts avancés.</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    href="/#contact" 
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-500 transition-colors"
                  >
                    Discutons IA
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}