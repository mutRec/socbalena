// tema.js — Gestió del tema de colors (desat al navegador)

const CLAU = 'sb_tema';

export const TEMES = [
  {
    id: 'abissal',
    nom: 'Abissal',
    desc: 'Blau fosc amb accents cian (original)',
    mostra: ['#050D1A', '#112240', '#00E5D0', '#E8F4F8']
  },
  {
    id: 'clar',
    nom: 'Marina clara',
    desc: 'Fons clars i text fosc',
    mostra: ['#E4F0F6', '#FFFFFF', '#00747E', '#123247']
  },
  {
    id: 'ocean',
    nom: 'Blau marí',
    desc: 'Blaus del mar amb accents cel',
    mostra: ['#0A2540', '#164673', '#4FC3F7', '#EAF6FF']
  },
  {
    id: 'pastel',
    nom: 'Pastel',
    desc: 'Tons suaus i delicats',
    mostra: ['#F9F3FB', '#FFFFFF', '#7568B0', '#D9707B']
  }
];

export function obtenirTema() {
  const desat = localStorage.getItem(CLAU);
  return TEMES.some(t => t.id === desat) ? desat : 'abissal';
}

export function aplicarTema(id) {
  const tema = TEMES.some(t => t.id === id) ? id : 'abissal';
  if (tema === 'abissal') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = tema;
  localStorage.setItem(CLAU, tema);
  return tema;
}
