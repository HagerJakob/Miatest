# 💖 Ich liebe dich - Website

Eine wunderschöne, moderne Website mit 1000 "Ich liebe dich" Herzen in einem romantischen Design.

## 🎯 Features

✅ **1000 "Ich liebe dich"** - Automatisch generiert mit einer Schleife (kein manuelles Wiederholen)  
✅ **Responsives Grid-Layout** - Passt sich automatisch an verschiedene Bildschirmgrößen an
- 1 Spalte auf Mobil (1 column)
- 2 Spalten auf Tablets (sm)
- 3 Spalten auf kleinen Desktops (md)
- 4 Spalten auf mittleren Desktops (lg)
- 5 Spalten auf großen Desktops (xl)

✅ **Schöne Card-Komponenten** mit:
- Abgerundeten Ecken (`rounded-xl`)
- Schatten und Hover-Effekten
- Padding und professionellem Layout
- Hover-Animation: Vergrößern und Farbwechsel
- Hintergrund-Gradient beim Hover

✅ **Romantisches Farbschema**:
- Rosa, Rot und Weiß Farbpalette
- Sanfte Gradienten
- Herziges Design mit 💖 Emoji

✅ **Sanfte Animationen**:
- Fade-In Animation für den Header
- Scale-In Animation für die Cards mit gestaffeltem Timing
- Smooth Transitions bei Hover-Effekten

✅ **Funktionale React Hooks**:
- `useState` für die Counter-Animation
- `useEffect` für das graduelle Laden der Zahlen

✅ **100% Tailwind CSS Styling** - Keine externen UI-Libraries!

## 🏗️ Projekt-Struktur

```
src/
├── App.tsx          # Hauptkomponente mit 1000 Cards
├── App.css          # Zusätzliches CSS (minimal)
├── index.css        # Tailwind CSS Direktiven + Custom Animationen
└── main.tsx         # Entry Point
```

## 🎨 Styling Highlights

### Layout
- Responsive Grid mit `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`
- Automatische Zeilenbreite mit `auto-rows-max`
- `max-w-7xl` Container für optimale Lesbarkeit

### Cards
```css
- bg-white rounded-xl p-6
- shadow-md hover:shadow-xl
- hover:scale-105 (vergrößert sich beim Hover)
- transition-all duration-300 (sanfte Übergänge)
```

### Farbschema
- Background: Gradient von rose-50 → pink-50 → red-50
- Header: Gradient von rose-500 → red-500
- Cards: Weiß mit hover Gradient
- Text: rose-700 → red-600 auf Hover

### Animationen
```css
@keyframes fadeIn { opacity: 0 → 1 }
@keyframes scaleIn { opacity: 0 + scale 0.95 → opacity 1 + scale 1 }
```

## 🚀 Verwendete Technologien

- **React 18** - UI Framework mit Functional Components & Hooks
- **Vite** - Modernes Build Tool für schnelle Entwicklung
- **TypeScript** - Für Type-Safety
- **Tailwind CSS** - Utility-First CSS Framework
- **PostCSS & Autoprefixer** - CSS Processing

## 📦 Installation & Start

```bash
# Dependencies installieren
npm install

# Dev Server starten
npm run dev
# → Öffnet http://localhost:5174/

# Production Build
npm run build

# Preview des Production Builds
npm run preview
```

## 💡 Code-Highlights

### 1000er Loop - Keine manuelle Repetition
```javascript
const loveMessages = Array.from({ length: 1000 }, (_, i) => i + 1)
```

### Animierter Counter beim Laden
```javascript
const [displayCount, setDisplayCount] = useState(0)
useEffect(() => {
  const interval = setInterval(() => {
    setDisplayCount(prev => prev < 1000 ? prev + 1 : prev)
  }, 1)
}, [])
```

### Gestaffelter Animation Delay
```javascript
style={{
  animationDelay: `${(num - 1) * 2}ms`,
}}
```

### Hover-Effekte mit Tailwind
```jsx
<div className="group hover:scale-105 transition-all duration-300">
  <div className="opacity-0 group-hover:opacity-100">Hover Gradient</div>
</div>
```

## 🎼 Browser-Unterstützung

Kompatibel mit allen modernen Browsern:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## 📱 Responsive Design

Die Website ist vollständig responsiv:
- ✅ Mobile (< 640px)
- ✅ Tablet (640px - 1024px)
- ✅ Desktop (> 1024px)

## 💖 Made with Love

Erstellt mit React, Vite und Tailwind CSS - ohne externe UI-Libraries!

---

**Happy Coding! 💖**

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
