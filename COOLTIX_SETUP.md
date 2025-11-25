# Cooltix Integráció - Útmutató

## 📋 Szükséges információk

A Cooltix integráció befejezéséhez az alábbi adatokra van szükség:

### 1. **Szervező ID** (Organizer ID)
- Jelentkezz be a Cooltix fiókodba
- Menj a szervező profilodra
- Az URL-ben látható lesz: `cooltix.hu/organizer/YOUR_ORGANIZER_ID`
- Másold ki ezt az ID-t

### 2. **API Kulcs** (opcionális, haladó használathoz)
- Lépj kapcsolatba a Cooltix support csapatával: support@cooltix.hu
- Kérd el az API hozzáférést
- Kapni fogsz egy API kulcsot

---

## 🔧 Beállítás lépései

### Alap integráció (Widget - egyszerű)

1. **Cooltix Widget beszerzése:**
   - Menj a Cooltix admin felületére
   - Válaszd ki az "Integráció" menüpontot
   - Másold ki a widget kódot

2. **Widget beillesztése:**
   - Nyisd meg: `src/components/Events.jsx`
   - Cseréld le a `YOUR_ORGANIZER_ID`-t a saját ID-dra

### API integráció (Haladó - saját dizájn)

1. **API kulcs beszerzése** (lásd fent)

2. **Környezeti változó beállítása:**
   ```bash
   # Hozz létre egy .env fájlt a projekt gyökerében
   VITE_COOLTIX_API_KEY=your_api_key_here
   VITE_COOLTIX_ORGANIZER_ID=your_organizer_id_here
   ```

3. **API hívás aktiválása:**
   - Nyisd meg: `src/components/Events.jsx`
   - Kommenteld ki a `useEffect` blokkot (töröld a `//` jeleket)
   - Cseréld le az API endpoint-ot a valós Cooltix API URL-re

---

## 📝 Következő lépések

1. **Add meg a szervező ID-t** → Cseréld le a `YOUR_ORGANIZER_ID`-t
2. **Frissítsd az esemény linkeket** → Cseréld le a `YOUR_EVENT_ID`-kat
3. **Teszteld** → Nyisd meg a localhost-ot és ellenőrizd

---

## 🆘 Segítség

Ha bármilyen kérdésed van:
- Cooltix Support: support@cooltix.hu
- Cooltix Dokumentáció: https://cooltix.hu/help/developers
