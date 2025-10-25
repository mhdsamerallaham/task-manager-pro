# 📱 Task Manager Pro - Test Rehberi

## 🎯 İlk Kurulum (Sadece 1 Kere)

### 1. iPhone'unda Expo Go İndir
- App Store'u aç
- "Expo Go" ara
- İndir ve yükle

### 2. Bilgisayarda Terminal Aç
```bash
cd C:\Users\Asus\Documents\task-manager-pro
npm start
```

### 3. QR Kodu Tara
- Terminal'de QR kod çıkacak
- iPhone kameranı aç
- QR kodu tara
- Expo Go'da aç

---

## ✅ Test Senaryoları (Video için ideal sıra)

### 📍 1. GİRİŞ EKRANI TESTİ (Login Screen)
**Ne yapacaksın:**
1. Uygulama açılınca Login ekranı gelecek
2. Email alanına **herhangi bir email** yaz (örn: `test@test.com`)
3. Şifre alanına **6 karakterden az** yaz (örn: `123`)
4. "Login" butonuna bas
5. ❌ Hata mesajı göreceksin: "Password must be at least 6 characters"

**Sonra:**
6. Şifreyi **6+ karakter** yap (örn: `123456`)
7. "Login" butonuna bas
8. ✅ Ana sayfaya geçeceksin

**Video'da söyle:**
> "Login sayfası email ve şifre validasyonu yapıyor. 6 karakterden az şifre kabul etmiyor."

---

### 📍 2. TASK EKLEME (Add Task)
**Ne yapacaksın:**
1. Sağ altta **mavi artı (+)** butonuna bas
2. "Add New Task" ekranı açılacak
3. **Title** yaz (örn: "Proje teslimi")
4. **Description** yaz (örn: "React Native proje videosunu çek")
5. **Priority** seç (Low/Medium/High) - **High** seç
6. **Due Date** butonuna bas
   - iOS date picker açılacak
   - Yarın için bir tarih seç
   - "Confirm" bas
7. **"Add Task"** butonuna bas
8. ✅ Ana sayfaya döneceksin, yeni task listede olacak

**Video'da söyle:**
> "Task ekleme sayfası iOS native date picker kullanıyor. Priority seviyeleri var: Low, Medium, High."

---

### 📍 3. FİLTRELEME (Filter Chips)
**Ne yapacaksın:**
1. Ana sayfada üstte **3 chip** var:
   - All Tasks (1)
   - Completed (0)
   - Pending (1)
2. **"All Tasks"** chip'ine bas - tüm tasklar
3. **"Pending"** chip'ine bas - sadece tamamlanmamışlar
4. **"Completed"** chip'ine bas - sadece tamamlanmışlar (şu an boş)

**Video'da söyle:**
> "Üstteki filter chip'leri ile taskları filtreleyebiliyoruz. Badge'ler sayıları gösteriyor."

---

### 📍 4. ARAMA (Search)
**Ne yapacaksın:**
1. Ana sayfada arama kutusuna **task başlığından kelime** yaz
2. Anlık arama yapacak (real-time)
3. İlgili tasklar filtrelenecek
4. Aramayı sil, tüm tasklar geri gelecek

**Video'da söyle:**
> "Search özelliği real-time çalışıyor. Yazarken hemen filtreliyor."

---

### 📍 5. SWIPE ACTIONS (En İyi Özellik!)
**Ne yapacaksın:**

#### SAĞA KAYDIRMA (Complete)
1. Bir taski **sağa kaydır** (swipe right)
2. ✅ **Yeşil complete** butonu çıkacak
3. Butona bas
4. Haptic feedback hissedeceksin (titreşim)
5. Task **tamamlanmış** olacak (yeşil ✓ işareti)

#### SOLA KAYDIRMA (Delete)
1. Bir taski **sola kaydır** (swipe left)
2. 🗑️ **Kırmızı delete** butonu çıkacak
3. Butona bas
4. Confirmation dialog çıkacak
5. "Delete" bas
6. Task silinecek

**Video'da söyle:**
> "Swipe gestures var. Sağa kaydırınca complete, sola kaydırınca delete. iOS haptic feedback ile."

---

### 📍 6. TASK DETAYLARI (Task Details)
**Ne yapacaksın:**
1. Listeden bir **taska tıkla**
2. "Task Details" sayfası açılacak
3. Göreceklerin:
   - ✅ Başlık
   - 📝 Açıklama
   - 📅 Tarih
   - ⭐ Priority (renkli badge)
   - ✓ Status (Completed/Pending)
4. **"Mark as Completed"** butonuna bas
5. Task tamamlanacak
6. Geri dön, listede ✓ işareti olacak

**Video'da söyle:**
> "Task details sayfasında tüm bilgileri görüyoruz. Buradan da task'ı complete edebiliyoruz."

---

### 📍 7. PULL TO REFRESH
**Ne yapacaksın:**
1. Ana sayfada **yukarıdan aşağı çek** (pull down)
2. Loading spinner göreceksin
3. Liste yenilenecek

**Video'da söyle:**
> "Pull to refresh ile listeyi yenileyebiliyoruz. Native gesture support."

---

### 📍 8. DARK MODE
**Ne yapacaksın:**
1. Altta **"Settings"** tab'ına bas
2. **"Dark Mode"** switch'ini aç
3. ✨ Uygulama dark theme'e geçecek
4. Home'a dön, tüm ekranlar dark
5. Settings'e geri dön, kapalı duruma getir
6. Light theme'e dönecek

**Video'da söyle:**
> "Tam dark mode desteği var. Tüm ekranlar theme'e göre değişiyor."

---

### 📍 9. ANİMASYONLAR (Bonus)
**Dikkat et:**
- Tasklar eklenirken **fade-in** animasyonu
- Swipe actions **smooth** animasyon
- Chip seçerken **renk geçişi**
- Modal açılırken **slide-up**

**Video'da söyle:**
> "React Native Reanimated ile smooth animasyonlar eklendi."

---

## 🎬 Video Çekim Sırası (2-4 Dakika)

### SENARYO:
1. **Giriş (10 sn):** "Merhaba, React Native Task Manager Pro uygulaması..."
2. **Login (15 sn):** Validasyon göster
3. **Task Ekle (20 sn):** Form + date picker + priority
4. **Filter (10 sn):** Chip'leri göster
5. **Search (10 sn):** Arama yap
6. **Swipe Actions (30 sn):** Sağa + sola kaydır, complete/delete
7. **Task Details (15 sn):** Detay sayfası
8. **Pull to Refresh (10 sn):** Yenile
9. **Dark Mode (15 sn):** Toggle ile göster
10. **Kapanış (15 sn):** "TypeScript, SQLite, animations, professional UI..."

---

## 🔥 Öne Çıkarılacak Teknik Özellikler

Video'da mutlaka bahset:
- ✅ TypeScript strict mode
- ✅ SQLite database (AsyncStorage değil!)
- ✅ React Native Reanimated
- ✅ Material Design (React Native Paper)
- ✅ iOS native gestures + haptics
- ✅ Unit tests
- ✅ Clean architecture
- ✅ Dark mode support

---

## 🆘 Sorun Gideri

### Expo Go'da uygulama açılmıyor?
```bash
# Terminal'de Ctrl+C bas, sonra:
npm start --clear
```

### QR kod çıkmıyor?
```bash
# Terminal'de 'w' bas (web için) veya 'i' bas (iOS simulator)
```

### Task eklemiyor?
- İnternet bağlantını kontrol et
- Expo Go güncel mi kontrol et

### Dark mode çalışmıyor?
- Settings tab'ındaki switch'i birkaç kere aç/kapat

---

## 📊 Beklenen Sonuçlar

✅ Login validasyonu çalışmalı
✅ Task ekleme/silme/güncelleme olmalı
✅ Filter chip'leri çalışmalı
✅ Search real-time olmalı
✅ Swipe actions smooth olmalı
✅ Haptic feedback hissedilmeli
✅ Dark mode tüm ekranlarda olmalı
✅ Animasyonlar smooth olmalı

---

## 🎯 Test Tamamlandı!

Şimdi GitHub'a yükle:
```bash
git remote add origin <your-repo-url>
git push -u origin master
```

Video çek ve projeyi teslim et! 🚀
