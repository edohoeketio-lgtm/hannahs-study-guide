import React, { useState } from 'react';
import { Calculator, Delete, X } from 'lucide-react';

const KEYS = [
  ['C', '⌫', '÷', '×'],
  ['7', '8', '9', '-'],
  ['4', '5', '6', '+'],
  ['1', '2', '3', '='],
  ['0', '.'],
];

export default function CalculatorModal({ open, onClose }) {
  const [expr, setExpr] = useState('0');

  if (!open) return null;

  const handleKey = (k) => {
    if (k === 'C') {
      setExpr('0');
      return;
    }
    if (k === '⌫') {
      setExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
      return;
    }
    if (k === '=') {
      try {
        const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/[^0-9+\-*/.()]/g, '');
        if (!sanitized) return;
        const result = Function(`"use strict"; return (${sanitized})`)();
        if (Number.isFinite(result)) {
          setExpr(String(Number(result.toFixed(6))));
        } else {
          setExpr('Error');
        }
      } catch {
        setExpr('Error');
      }
      return;
    }

    setExpr((prev) => {
      if (prev === '0' && /[0-9]/.test(k)) return k;
      if (prev === 'Error') return /[0-9]/.test(k) ? k : '0';
      return prev + k;
    });
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div
        className="drawer-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="JAMB CBT Calculator"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <div className="sheet-handle-wrap" aria-hidden="true">
            <span className="sheet-handle" />
          </div>
          <div className="sheet-title-row">
            <div className="sheet-title-group">
              <Calculator size={18} color="#1b6b4a" />
              <strong className="sheet-title">CBT Calculator</strong>
            </div>
            <button type="button" className="pill-btn" onClick={onClose}>
              <X size={16} /> Close
            </button>
          </div>
        </div>

        <div className="sheet-body">
          <div className="calc-display" aria-live="polite">
            {expr}
          </div>
          <div className="calc-grid">
            {KEYS.flat().map((k) => (
              <button
                key={k}
                type="button"
                className={`calc-key ${k === '=' ? 'is-eq' : ''} ${['+', '-', '×', '÷'].includes(k) ? 'is-op' : ''} ${k === '0' ? 'is-wide' : ''}`}
                onClick={() => handleKey(k)}
              >
                {k === '⌫' ? <Delete size={17} /> : k}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
