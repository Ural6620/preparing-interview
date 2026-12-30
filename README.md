# English × Java

Har kuni bitta ingliz tili mavzusi va shu grammatikada yozilgan Java darsi. Reja: [PLAN.md](PLAN.md).

## Ishga tushirish

```sh
npm install
npm run dev
```

Google bilan kirilsa, progress Firestore'da `users/{uid}` hujjatining `lessons` maydonida saqlanadi va hamma qurilmada bir xil bo'ladi. Kirilmasa, shu brauzerda qoladi (localStorage) va keyin kirilganda akkauntga qo'shiladi.

Lokal ishda login uchun `.env.example` ni `.env.local` ga ko'chirib, Firebase sozlamalarini yozing. Hosting'da ular avtomatik olinadi.

## Yangi dars qo'shish

`src/content/days/` ichida `day41.js` yarating (tuzilishi oldingi darslardagidek) va uni `src/content/days/index.js` ga qo'shing. Gapirish mashqlari (tez javob va qo'shimcha savollar) `src/content/speaking.js` da, kun raqami bo'yicha.

Har 5-kundan keyin mini interview o'zi paydo bo'ladi. Uning ovoz yozuvlari faqat qurilmaning o'zida (IndexedDB) turadi.

## Deploy

`npm run deploy` saytni Firebase Hosting'ga yuklaydi. Windows'da PowerShell yoki VS Code terminalidan ishga tushiring.
