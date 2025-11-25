# 🚀 Király Rendezvényház - Vercel Deployment Útmutató

## 📋 Előfeltételek

1. **GitHub fiók** - [github.com](https://github.com)
2. **Vercel fiók** - [vercel.com](https://vercel.com) (GitHub-bal be tudsz jelentkezni)
3. **Git telepítve** a gépeden

---

## 🔧 1. Lépés: Git Repository Létrehozása

### Terminálban (a projekt mappában):

```bash
# Git inicializálása (ha még nincs)
git init

# .gitignore fájl ellenőrzése (már létezik a Vite projektben)
# Tartalmazza: node_modules, dist, .env stb.

# Fájlok hozzáadása
git add .

# Első commit
git commit -m "Initial commit - Király Rendezvényház website"
```

---

## 🌐 2. Lépés: GitHub Repository Létrehozása

1. Menj a [github.com/new](https://github.com/new) oldalra
2. Repository neve: `kiraly-rendezvenyhaz`
3. Állítsd **Private**-ra vagy **Public**-ra (te döntöd)
4. **NE** add hozzá a README, .gitignore vagy license-t (már van)
5. Kattints **Create repository**-ra

### Terminálban kapcsold össze a GitHub-bal:

```bash
# Cseréld le 'USERNAME'-t a saját GitHub felhasználónevedre
git remote add origin https://github.com/USERNAME/kiraly-rendezvenyhaz.git

# Push-old fel a kódot
git branch -M main
git push -u origin main
```

---

## ☁️ 3. Lépés: Vercel Deployment

### A. Vercel-en keresztül (Ajánlott - Egyszerűbb):

1. **Menj a [vercel.com](https://vercel.com)**
2. **Jelentkezz be** GitHub fiókkal
3. Kattints **"Add New Project"**
4. **Import Git Repository**:
   - Válaszd ki a `kiraly-rendezvenyhaz` repository-t
   - Ha nem látod, kattints **"Adjust GitHub App Permissions"**-ra
5. **Configure Project**:
   - **Framework Preset**: Vite (automatikusan felismeri)
   - **Root Directory**: `./` (alapértelmezett)
   - **Build Command**: `npm run build` (automatikus)
   - **Output Directory**: `dist` (automatikus)
6. Kattints **"Deploy"**

### B. Vercel CLI-vel (Haladó):

```bash
# Vercel CLI telepítése globálisan
npm install -g vercel

# Bejelentkezés
vercel login

# Deploy
vercel

# Követd az utasításokat:
# - Set up and deploy? Yes
# - Which scope? (válaszd a fiókodat)
# - Link to existing project? No
# - Project name? kiraly-rendezvenyhaz
# - Directory? ./
# - Override settings? No
```

---

## ✅ 4. Lépés: Deployment Ellenőrzése

1. Vercel automatikusan build-eli a projektet
2. Kapsz egy URL-t: `https://kiraly-rendezvenyhaz.vercel.app`
3. **Ellenőrizd**:
   - ✅ Képek betöltődnek
   - ✅ Animációk működnek
   - ✅ Linkek működnek
   - ✅ Térkép betöltődik

---

## 🔄 5. Automatikus Deploy (CI/CD)

Mostantól **minden push után** a `main` branch-re:
- ✅ Vercel **automatikusan** újra deploy-olja az oldalt
- ✅ Kapsz **preview URL**-t minden commit-hoz
- ✅ **Production** deploy csak a main branch-ről

### Frissítés workflow:

```bash
# Módosítások után
git add .
git commit -m "Frissítés: új funkció hozzáadva"
git push

# Vercel automatikusan deploy-ol! 🚀
```

---

## 🌍 6. Custom Domain Beállítása (Opcionális)

1. Vercel Dashboard → Project → **Settings** → **Domains**
2. Add hozzá a saját domain-edet (pl. `kiralyrendezvenyhaz.hu`)
3. Állítsd be a DNS rekordokat (Vercel megmondja hogyan):
   - **A Record**: `76.76.21.21`
   - **CNAME**: `cname.vercel-dns.com`
4. Várj 24-48 órát a DNS propagációra

---

## 🔒 7. Environment Variables (Ha szükséges)

Ha van `.env` fájlod (pl. API kulcsok):

1. Vercel Dashboard → Project → **Settings** → **Environment Variables**
2. Add hozzá a változókat:
   - `VITE_COOLTIX_API_KEY`
   - `VITE_COOLTIX_ORGANIZER_ID`
3. Redeploy a projekt

---

## 📊 8. Analytics & Performance

Vercel automatikusan nyújt:
- ✅ **Analytics** - Látogatói statisztikák
- ✅ **Speed Insights** - Teljesítmény mérés
- ✅ **Error Tracking** - Hiba monitoring

Ezeket a Dashboard-on találod.

---

## 🆘 Troubleshooting

### Probléma: Build Error

```bash
# Lokálisan teszteld a build-et
npm run build

# Ha hibát kapsz, javítsd és próbáld újra
```

### Probléma: Képek nem töltődnek be

- Ellenőrizd, hogy a képek a `public/` mappában vannak
- URL-ek `/` jellel kezdődnek (pl. `/kiraly-logo.jpg`)

### Probléma: 404 Error

- Vite projekteknél a routing automatikus
- Ha SPA routing-ot használsz, Vercel automatikusan kezeli

---

## 🎉 Kész!

A weboldalad most élőben van! 🚀

**Production URL**: `https://kiraly-rendezvenyhaz.vercel.app`

### Következő lépések:
1. ✅ Teszteld minden funkciót
2. ✅ Állíts be custom domain-t
3. ✅ Oszd meg a linket!
4. ✅ Monitor-ozd az analytics-et

---

## 📞 Hasznos Linkek

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Support](https://vercel.com/support)

---

**Készítette**: Király Rendezvényház Weboldal
**Dátum**: 2024
