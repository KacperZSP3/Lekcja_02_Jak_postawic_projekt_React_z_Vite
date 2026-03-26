import { useState } from 'react';

export default function Lekcja02Interactive() {
  const [activeTab, setActiveTab] = useState('cdn');
  const [expandedFile, setExpandedFile] = useState(null);

  const cdnDisadvantages = [
    { title: 'Zależność od sieci', desc: 'React załadowywany z CDN może być niedostępny lub wolnie ładować się' },
    { title: 'Brak JSX w przeglądarce', desc: 'Musimy pisać React.createElement zamiast wygodnego JSX' },
    { title: 'Brak hot-reload', desc: 'Każda zmiana wymaga ręcznego odświeżenia strony' },
    { title: 'Brak bundlowania', desc: 'Wczytujemy cały React, nawet jeśli używamy tylko ułamka funkcji' },
    { title: 'Brak menedżera pakietów', desc: 'Trudno dodawać biblioteki trzecie i zarządzać zależnościami' },
  ];

  const projectFiles = [
    {
      name: 'index.html',
      desc: 'Punkt wejścia aplikacji. Zawiera div#root do którego React renderuje komponenty.',
      icon: '📄',
    },
    {
      name: 'src/main.jsx',
      desc: 'Inicjalizuje React, tworzy root i renderuje komponent App.',
      icon: '⚙️',
    },
    {
      name: 'src/App.jsx',
      desc: 'Główny komponent aplikacji - tu dodajemy naszą logikę i komponenty.',
      icon: '🎯',
    },
    {
      name: 'src/ (folder)',
      desc: 'Katalog, w którym żyje cały kod naszej aplikacji. Nic nie edytujemy poza tym.',
      icon: '📁',
    },
    {
      name: 'node_modules/ (folder)',
      desc: 'Zawiera zainstalowane zależności. Nigdy ręcznie nie edytujemy - zarządzane przez npm.',
      icon: '📦',
    },
    {
      name: 'package.json',
      desc: 'Plik konfiguracyjny projektu z listą zależności i dostępnymi skryptami npm.',
      icon: '📋',
    },
    {
      name: 'vite.config.js',
      desc: 'Konfiguracja narzędzia Vite. Zazwyczaj nie musimy tego edytować.',
      icon: '⚙️',
    },
  ];

  const viteCommands = [
    { cmd: 'npm create vite@latest', desc: 'Uruchamia generator nowego projektu Vite' },
    { cmd: 'npm install', desc: 'Pobiera wszystkie zależności z npm i umieszcza je w node_modules/' },
    { cmd: 'npm run dev', desc: 'Uruchamia serwer deweloperski z hot-reload na localhost:5173' },
    { cmd: 'npm run build', desc: 'Buduje paczkę produkcyjną - minifikuje i optymalizuje kod' },
  ];

  return (
    <div style={s.container}>
      <h1 style={s.title}>Lekcja 2: Jak postawić projekt React z Vite</h1>

      <div style={s.tabsWrapper}>
        <div style={s.tabs}>
          <button
            style={{ ...s.tabButton, ...(activeTab === 'cdn' ? s.tabButtonActive : {}) }}
            onClick={() => setActiveTab('cdn')}
          >
            1. Dlaczego nie CDN?
          </button>
          <button
            style={{ ...s.tabButton, ...(activeTab === 'struktura' ? s.tabButtonActive : {}) }}
            onClick={() => setActiveTab('struktura')}
          >
            2. Struktura projektu
          </button>
          <button
            style={{ ...s.tabButton, ...(activeTab === 'komendy' ? s.tabButtonActive : {}) }}
            onClick={() => setActiveTab('komendy')}
          >
            3. Komendy Vite
          </button>
        </div>

        <div style={s.content}>
          {activeTab === 'cdn' && (
            <div>
              <h2 style={s.sectionTitle}>Sekcja 1.1 — Dlaczego nie CDN?</h2>
              <p style={s.intro}>
                React z CDN ma wiele ograniczeń, które sprawiają, że nie jest rozwiązaniem dla prawdziwych projektów:
              </p>
              <div style={s.disadvantagesList}>
                {cdnDisadvantages.map((item, idx) => (
                  <div key={idx} style={s.disadvantageItem}>
                    <h3 style={s.itemTitle}>{item.title}</h3>
                    <p style={s.itemDesc}>{item.desc}</p>
                  </div>
                ))}
              </div>
              <div style={s.conclusion}>
                <strong>Podsumowanie:</strong> CDN to narzędzie do nauki, a nie do produkcji. W prawdziwej pracy
                frontendowej używamy menedżera pakietów (npm) i narzędzi do budowania (Vite).
              </div>
            </div>
          )}

          {activeTab === 'struktura' && (
            <div>
              <h2 style={s.sectionTitle}>Sekcja 2.1 — Struktura wygenerowanego projektu</h2>
              <p style={s.intro}>Kliknij na plik/folder, aby zobaczyć jego opis:</p>
              <div style={s.fileTree}>
                {projectFiles.map((file, idx) => (
                  <div key={idx}>
                    <div
                      style={s.fileItem}
                      onClick={() => setExpandedFile(expandedFile === idx ? null : idx)}
                    >
                      <span style={s.fileIcon}>{file.icon}</span>
                      <span style={s.fileName}>{file.name}</span>
                      <span style={s.chevron}>{expandedFile === idx ? '▼' : '▶'}</span>
                    </div>
                    {expandedFile === idx && <div style={s.fileDesc}>{file.desc}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'komendy' && (
            <div>
              <h2 style={s.sectionTitle}>Sekcja 3.1 — Komendy Vite</h2>
              <p style={s.intro}>Oto główne komendy, które będziesz używać przy pracy z Vite:</p>
              <div style={s.commandsList}>
                {viteCommands.map((item, idx) => (
                  <div key={idx} style={s.commandItem}>
                    <div style={s.commandCode}>{item.cmd}</div>
                    <div style={s.commandDesc}>{item.desc}</div>
                  </div>
                ))}
              </div>
              <div style={s.tip}>
                💡 <strong>Wskazówka:</strong> Większość czasu spędzisz na `npm run dev`. Ta komenda uruchamia
                lokalny serwer z hot-reload, dzięki czemu zmiany pojawiają się natychmiast w przeglądarce.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const s = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f0f2f5',
    borderRadius: '8px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  title: {
    color: '#0d6efd',
    marginBottom: '30px',
    fontSize: '28px',
    fontWeight: 'bold',
  },
  tabsWrapper: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid #e0e0e0',
    padding: '0',
    margin: '0',
  },
  tabButton: {
    flex: 1,
    padding: '16px 20px',
    border: 'none',
    backgroundColor: '#f9f9f9',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#555',
    transition: 'all 0.3s ease',
  },
  tabButtonActive: {
    backgroundColor: '#0d6efd',
    color: 'white',
    borderBottom: '2px solid #0d6efd',
  },
  content: {
    padding: '30px',
    minHeight: '400px',
  },
  sectionTitle: {
    fontSize: '20px',
    color: '#0d6efd',
    marginBottom: '15px',
    fontWeight: 'bold',
  },
  intro: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '20px',
    lineHeight: '1.6',
  },
  disadvantagesList: {
    display: 'grid',
    gap: '12px',
    marginBottom: '20px',
  },
  disadvantageItem: {
    padding: '15px',
    backgroundColor: '#f5f5f5',
    borderLeft: '4px solid #0d6efd',
    borderRadius: '4px',
  },
  itemTitle: {
    fontSize: '15px',
    color: '#0d6efd',
    margin: '0 0 8px 0',
    fontWeight: 'bold',
  },
  itemDesc: {
    fontSize: '13px',
    color: '#666',
    margin: '0',
    lineHeight: '1.5',
  },
  conclusion: {
    padding: '15px 20px',
    backgroundColor: '#e7f3ff',
    borderRadius: '4px',
    fontSize: '14px',
    color: '#0c5aa0',
    lineHeight: '1.6',
  },
  fileTree: {
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    overflow: 'hidden',
    border: '1px solid #e0e0e0',
  },
  fileItem: {
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    borderBottom: '1px solid #e8e8e8',
    transition: 'background 0.2s',
  },
  fileIcon: {
    marginRight: '10px',
    fontSize: '18px',
  },
  fileName: {
    flex: 1,
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
  },
  chevron: {
    fontSize: '12px',
    color: '#0d6efd',
  },
  fileDesc: {
    padding: '12px 16px 12px 44px',
    backgroundColor: '#f0f7ff',
    fontSize: '13px',
    color: '#555',
    lineHeight: '1.5',
    borderBottom: '1px solid #e8e8e8',
  },
  commandsList: {
    display: 'grid',
    gap: '15px',
    marginBottom: '20px',
  },
  commandItem: {
    backgroundColor: '#f5f5f5',
    padding: '15px',
    borderRadius: '4px',
    borderLeft: '4px solid #198754',
  },
  commandCode: {
    fontFamily: '"Courier New", monospace',
    backgroundColor: '#2d3436',
    color: '#4ade80',
    padding: '10px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    marginBottom: '8px',
    fontWeight: 'bold',
  },
  commandDesc: {
    fontSize: '13px',
    color: '#666',
    lineHeight: '1.5',
  },
  tip: {
    padding: '15px 20px',
    backgroundColor: '#d4edda',
    borderRadius: '4px',
    fontSize: '13px',
    color: '#155724',
    lineHeight: '1.6',
    borderLeft: '4px solid #198754',
  },
};
