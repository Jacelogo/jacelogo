export const $ = (sel) => document.querySelector(sel);
export const $$ = (sel) => document.querySelectorAll(sel);
export const createEl = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

export function saveJSON(key, data){ localStorage.setItem(key, JSON.stringify(data)); }
export function loadJSON(key, fallback = []){ try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch(e){ return fallback; } }

