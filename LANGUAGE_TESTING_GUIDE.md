# Language Switching Testing Guide

## 🌐 How to Test Language Transitions

### Method 1: Using the Language Switcher Component (Production)

1. **Start the frontend server:**
   ```bash
   cd frontend
   npm run dev
   ```

2. **Open the application** in your browser (http://localhost:8082)

3. **Look for the Language Switcher** in the header/navigation area
   - Click the globe icon 🌐
   - A dropdown menu will appear with all available languages
   - Click any language to switch

4. **Verify the changes:**
   - Sidebar navigation text updates
   - Hero banner content updates
   - All UI text translates
   - Language preference persists on page reload

---

### Method 2: Using the Test Component (Development)

1. **Add the test component to your page:**
   ```tsx
   // In any route file (e.g., src/routes/index.tsx)
   import { LanguageSwitcherTest } from '@/components/LanguageSwitcherTest';

   export function Index() {
     return (
       <div>
         {/* Your existing content */}
         <LanguageSwitcherTest />
       </div>
     );
   }
   ```

2. **The test component shows:**
   - Current language with flag
   - Quick language buttons (EN, RW, FR, SW)
   - Live translation examples
   - LocalStorage status
   - HTML lang attribute

3. **Click language buttons** to instantly switch and see translations update

---

### Method 3: Browser DevTools Testing

#### Check LocalStorage:
```javascript
// Open browser console (F12)
localStorage.getItem('language')  // Returns: 'en', 'rw', 'fr', or 'sw'
localStorage.setItem('language', 'rw')  // Manually set language
```

#### Check HTML Lang Attribute:
```javascript
document.documentElement.lang  // Should match current language
```

#### Test Translation Function:
```javascript
// In console, you can't directly access useI18n, but you can verify:
// 1. Sidebar text changes
// 2. Hero banner text changes
// 3. Button labels change
```

---

### Method 4: Manual Testing Checklist

#### Navigation (Sidebar)
- [ ] Home → "Home" / "Ahabanza" / "Accueil" / "Nyumbani"
- [ ] Search → "Search" / "Gushaka" / "Rechercher" / "Tafuta"
- [ ] Movies → "Movies" / "Filime" / "Films" / "Filamu"
- [ ] Series → "Series" / "Urukurikirane" / "Séries" / "Mfululizo"
- [ ] Genres → "Genres" / "Ubwoko" / "Genres" / "Aina"
- [ ] Watchlist → "Watchlist" / "Urutonde rw'uko reba" / "Ma liste" / "Orodha ya Kutazama"
- [ ] Profile → "Profile" / "Profil" / "Profil" / "Wasifu"

#### Hero Banner
- [ ] Director → "Lee Cronin's" (same in all languages)
- [ ] Title → "THE MUMMY" (same in all languages)
- [ ] Genre → "Horror" / "Ubwoba" / "Horreur" / "Hofu"
- [ ] Year → "2026" (same in all languages)
- [ ] Label → "Siniya" (same in all languages)
- [ ] Description translates correctly
- [ ] Play button → "Play" / "Reba" / "Regarder" / "Tazama"
- [ ] Add to Watchlist → "Add to Watchlist" / "Ongereza ku rutonde" / "Ajouter à ma liste" / "Ongeza kwenye Orodha"

#### Persistence
- [ ] Switch to Kinyarwanda
- [ ] Refresh page (F5)
- [ ] Language remains Kinyarwanda
- [ ] Switch to French
- [ ] Close and reopen browser
- [ ] Language is still French

#### Responsive Design
- [ ] Test on mobile (< 640px)
- [ ] Test on tablet (640px - 1024px)
- [ ] Test on desktop (> 1024px)
- [ ] Language switcher works on all sizes

---

## 🧪 Testing Scenarios

### Scenario 1: First-Time User
1. Open app for first time
2. Should default to English
3. Switch to preferred language
4. Refresh page
5. Language should persist

### Scenario 2: Multi-Language Workflow
1. Start in English
2. Switch to Kinyarwanda
3. Navigate to different pages
4. All content should be in Kinyarwanda
5. Switch to French
6. All content should be in French
7. Switch back to English
8. All content should be in English

### Scenario 3: Browser Storage
1. Open DevTools → Application → LocalStorage
2. Look for key: `language`
3. Value should be: `en`, `rw`, `fr`, or `sw`
4. Manually change value in DevTools
5. Refresh page
6. UI should update to match new language

### Scenario 4: Mobile Testing
1. Open on mobile device or use DevTools device emulation
2. Click language switcher
3. Dropdown should appear correctly
4. Language should switch smoothly
5. No layout breaks

---

## 📊 Expected Translations

### English (en) - Default
```
Home, Search, Movies, Series, Genres, Watchlist, Profile
Play, Add to Watchlist, Loading, Error, Success
```

### Kinyarwanda (rw)
```
Ahabanza, Gushaka, Filime, Urukurikirane, Ubwoko, Urutonde rw'uko reba, Profil
Reba, Ongereza ku rutonde, Irateguye, Ikosa, Byagenze neza
```

### French (fr)
```
Accueil, Rechercher, Films, Séries, Genres, Ma liste, Profil
Lecture, Ajouter à ma liste, Chargement, Erreur, Succès
```

### Kiswahili (sw)
```
Nyumbani, Tafuta, Filamu, Mfululizo, Aina, Orodha ya Kutazama, Wasifu
Cheza, Ongeza kwenye Orodha, Inapakia, Hitilafu, Imefanikiwa
```

---

## 🐛 Troubleshooting

### Language doesn't change
- Clear browser cache (Ctrl+Shift+Delete)
- Check console for errors (F12)
- Verify I18nProvider wraps your app
- Check if useI18n hook is used correctly

### Translations missing
- Check if translation key exists in `translations.ts`
- Verify key format: `'section.key'`
- Check for typos in translation keys
- Add missing translations to all language objects

### LocalStorage not working
- Check if localStorage is enabled
- Check browser privacy settings
- Try in non-private/incognito mode
- Verify localStorage key: `localStorage.getItem('language')`

### HTML lang attribute not updating
- Check if I18nProvider useEffect is running
- Verify document is available (not SSR issue)
- Check browser console for errors

---

## ✅ Verification Checklist

- [ ] All 4 languages available in switcher
- [ ] Language persists after page refresh
- [ ] All navigation items translate
- [ ] Hero banner content translates
- [ ] No console errors
- [ ] Responsive on all screen sizes
- [ ] Smooth transitions between languages
- [ ] LocalStorage working correctly
- [ ] HTML lang attribute updates
- [ ] All translation keys have values

---

## 🚀 Production Testing

Before deploying:

1. **Test all 4 languages** on production build
2. **Test on multiple browsers** (Chrome, Firefox, Safari, Edge)
3. **Test on multiple devices** (mobile, tablet, desktop)
4. **Test with different network speeds** (slow 3G, 4G, WiFi)
5. **Verify translations** with native speakers
6. **Check SEO** (lang attribute for search engines)
7. **Monitor performance** (no lag when switching)

---

## 📝 Notes

- Default language: **English (en)**
- Languages supported: **English, Kinyarwanda, French, Kiswahili**
- Storage method: **Browser LocalStorage**
- Persistence: **Across sessions**
- Scope: **Global (entire application)**

---

## 🎯 Next Steps

1. Add more translation keys as needed
2. Add language-specific fonts if required
3. Add RTL support for Arabic (future)
4. Implement server-side language detection
5. Add language analytics tracking
