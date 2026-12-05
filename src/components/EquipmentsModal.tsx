"use client";

import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { EquipementGroup } from '@/data/equipements';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  groups: EquipementGroup[];
  /** Libellé de l'en-tête, ex. « Équipements de La Roulotte » */
  title: string;
}

export default function EquipmentsModal({ isOpen, onClose, groups, title }: Props) {
  const [mounted, setMounted] = useState(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent scrolling when modal is open and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[99999] bg-white overflow-y-auto">
      {/* Barre d'en-tête collante avec bouton fermer */}
      <div className="sticky top-0 z-[110] bg-white/95 backdrop-blur-md px-4 py-3 md:px-8 border-b border-gray-100 flex items-center justify-between">
        <button 
          onClick={onClose}
          className="cursor-pointer bg-white rounded-full p-2 shadow-sm hover:bg-gray-100 transition-colors border border-gray-200 text-gray-800 flex items-center justify-center"
          aria-label="Fermer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <span className="font-semibold text-gray-700 text-sm md:text-base">{title}</span>
        <div className="w-10" aria-hidden="true"></div>
      </div>

      <div className="text-gray-800 antialiased p-4 md:p-8 lg:p-12 w-full">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-900">Tout ce que vous trouverez dans le logement</h2>

            {/* Conteneur Masonry pour les cartes */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
                {groups.map((group) => (
                    <div key={group.title} className="break-inside-avoid mb-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="bg-[#F3F0E6] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#3A3920] flex items-center gap-2">
                            {group.icon && <i className={group.icon}></i>} {group.title}
                        </div>
                        <div className="p-5 flex flex-col gap-5">
                            {group.items.map((item) => (
                                <div key={item.label} className={`flex items-start gap-4 ${item.unavailable ? 'text-gray-400' : ''}`}>
                                    <i className={`${item.icon} ${item.unavailable ? 'text-gray-400' : 'text-[#5C5A33]'} mt-1 text-lg w-6 text-center`}></i>
                                    <div className="flex flex-col">
                                        <span className={`text-sm font-medium ${item.unavailable ? 'line-through' : ''}`}>{item.label}</span>
                                        {item.detail && <span className="text-xs text-gray-500 mt-1">{item.detail}</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
