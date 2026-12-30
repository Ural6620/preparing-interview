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

`src/content/days/` ichida `day16.js` yarating (tuzilishi oldingi darslardagidek) va uni `src/content/days/index.js` ga qo'shing.

## Deploy

`npm run deploy` saytni Firebase Hosting'ga yuklaydi. Windows'da PowerShell yoki VS Code terminalidan ishga tushiring.
