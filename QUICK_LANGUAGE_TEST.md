# Quick Language Switching Test Guide

## 🌐 Where to Find the Language Switcher

The language switcher button should be visible in your application. Here's what to look for:

### Visual Indicators:
- **Icon**: Globe icon 🌐
- **Location**: Usually in the header/navigation area
- **Label**: Shows current language with flag (e.g., 🇬🇧 English)

---

## 🧪 How to Test Language Switching

### Step 1: Locate the Button
1. Look for the **globe icon (🌐)** in your UI
2. You should see it displays the current language
3. Example: "🇬🇧 English" or just "🇬🇧" on mobile

### Step 2: Click the Language Switcher
1. Click on the globe icon or language button
2. A **dropdown menu** should appear
3. You'll see 4 language options:
   - 🇬🇧 English (en)
   - 🇷🇼 Kinyarwanda (rw)
   - 🇫🇷 Français (fr)
   - 🇹🇿 Kiswahili (sw)

### Step 3: Switch Languages
1. Click on any language option
2. The dropdown closes
3. **Observe the changes:**
   - Sidebar navigation text updates
   - Hero banner content changes
   - All UI text translates
   - Button labels change

### Step 4: Verify Persistence
1. Switch to **Kinyarwanda** (🇷🇼)
2. **Refresh the page** (F5 or Ctrl+R)
3. The language should **still be Kinyarwanda**
4. This confirms it's saved to browser storage

---

## ✅ What Should Change When You Switch Languages

### When you switch to Kinyarwanda (🇷🇼):

**Sidebar Navigation:**
- Home → Ahabanza
- Search → Gushaka
- Movies → Filime
- Series → Urukurikirane
- Genres → Ubwoko
- Watchlist → Urutonde rw'uko reba
- Profile → Profil

**Hero Banner:**
- Genre: Horror → Ubwoba
- Play button: Play → Reba
- Add to Watchlist: Add to Watchlist → Ongereza ku rutonde

---

### When you switch to French (🇫🇷):

**Sidebar Navigation:**
- Home → Accueil
- Search → Rechercher
- Movies → Films
- Series → Séries
- Genres → Genres
- Watchlist → Ma liste
- Profile → Profil

**Hero Banner:**
- Genre: Horror → Horreur
- Play button: Play → Lecture
- Add to Watchlist: Add to Watchlist → Ajouter à ma liste

---

### When you switch to Kiswahili (🇹🇿):

**Sidebar Navigation:**
- Home → Nyumbani
- Search → Tafuta
- Movies → Filamu
- Series → Mfululizo
- Genres → Aina
- Watchlist → Orodha ya Kutazama
- Profile → Wasifu

**Hero Banner:**
- Genre: Horror → Hofu
- Play button: Play → Tazama
- Add to Watchlist: Add to Watchlist → Ongeza kwenye Orodha

---

## 🔍 How to Verify It's Working

### Check 1: Visual Changes
- [ ] Sidebar text changes immediately
- [ ] Hero banner content updates
- [ ] Button labels change
- [ ] No page reload needed

### Check 2: Language Persistence
- [ ] Switch to Kinyarwanda
- [ ] Refresh page (F5)
- [ ] Still shows Kinyarwanda
- [ ] Switch to French
- [ ] Close browser tab
- [ ] Reopen the site
- [ ] Still shows French

### Check 3: Browser Storage
1. Open **DevTools** (F12)
2. Go to **Application** tab
3. Click **LocalStorage**
4. Look for key: `language`
5. Value should be: `en`, `rw`, `fr`, or `sw`

### Check 4: HTML Language Attribute
1. Open **DevTools** (F12)
2. Go to **Inspector/Elements** tab
3. Look at the `<html>` tag
4. Should show: `<html lang="en">` or `<html lang="rw">` etc.
5. Changes when you switch languages

---

## 🎯 Complete Testing Flow

```
1. Open Application
   ↓
2. See Language Switcher (🌐)
   ↓
3. Click Language Switcher
   ↓
4. Dropdown Menu Appears
   ↓
5. Select "Kinyarwanda" (🇷🇼)
   ↓
6. All Text Updates to Kinyarwanda
   ↓
7. Refresh Page (F5)
   ↓
8. Language Still Kinyarwanda ✓
   ↓
9. Select "French" (🇫🇷)
   ↓
10. All Text Updates to French
    ↓
11. Close Browser
    ↓
12. Reopen Site
    ↓
13. Language Still French ✓
    ↓
SUCCESS! Language Switching Works!
```

---

## 🐛 If It's Not Working

### Issue: Can't find language switcher button
- **Solution**: Look for globe icon (🌐) in header
- **Alternative**: Check if it's hidden on mobile (scroll right)
- **Check**: Make sure I18nProvider is wrapping the app

### Issue: Language doesn't change
- **Solution**: Clear browser cache (Ctrl+Shift+Delete)
- **Check**: Open DevTools console (F12) for errors
- **Verify**: useI18n hook is properly imported

### Issue: Language doesn't persist after refresh
- **Solution**: Check if LocalStorage is enabled
- **Check**: Open DevTools → Application → LocalStorage
- **Try**: Use non-private/incognito mode

### Issue: Some text doesn't translate
- **Solution**: That text might not have a translation yet
- **Check**: Add translation key to `translations.ts`
- **Note**: Only translated keys will change

---

## 📱 Mobile Testing

On mobile devices:
1. The language switcher might be **smaller** or **in a different location**
2. Tap the **globe icon (🌐)**
3. The dropdown should appear **above or below** the button
4. Select your language
5. All content updates

---

## 🎉 Success Indicators

You'll know it's working when:

✅ Language switcher button is visible  
✅ Clicking it shows a dropdown menu  
✅ Selecting a language changes all UI text  
✅ Language persists after page refresh  
✅ Works on mobile and desktop  
✅ No console errors  
✅ Smooth transitions between languages  

---

## 📊 Languages Available

| Flag | Language | Code | Status |
|------|----------|------|--------|
| 🇬🇧 | English | en | ✅ Default |
| 🇷🇼 | Kinyarwanda | rw | ✅ Complete |
| 🇫🇷 | Français | fr | ✅ Complete |
| 🇹🇿 | Kiswahili | sw | ✅ Complete |

---

## 💡 Tips

1. **Test all 4 languages** to ensure they all work
2. **Refresh after each switch** to verify persistence
3. **Check DevTools** to see LocalStorage changes
4. **Test on mobile** to ensure responsive design
5. **Share with team** to get feedback on translations

---

## 🚀 Next Steps

Once language switching is working:
1. ✅ Verify all translations are correct
2. ✅ Test on different browsers
3. ✅ Test on mobile devices
4. ✅ Get feedback from native speakers
5. ✅ Deploy to production

---

**Happy Testing! 🎉**
