# Web3 Smart Contract Interaction (Task 1)

Ushbu loyiha Web3.js kutubxonasidan foydalangan holda smart-kontraktlar bilan ishlashni ko'rsatib beradi.

## Bajarilgan vazifalar:
1.  **Web3.js o'rnatish**: `npm install web3` orqali kutubxona loyihaga qo'shildi.
2.  **MetaMask ulanishi**: Localhost (Ganche/Hardhat) tarmog'iga ulanish mexanizmi yaratildi.
3.  **ABI yuklash**: Kontrakt ABI fayli `src/abi.json` ko'rinishida loyihaga yuklandi.
4.  **Kontrakt obyekti**: Berilgan adres va ABI orqali `web3.eth.Contract` obyekti yaratildi.
5.  **View Call**: `getCount()` funksiyasi yordamida ma'lumot o'qish va konsolga chiqarish amalga oshirildi.
6.  **Transaction Send**: `increment()` funksiyasi orqali kontraktga tranzaksiya yuborish (send metodi) bajarildi.
7.  **Error Handling**: Tranzaksiya va ulanish jarayonidagi xatoliklarni ushlash va foydalanuvchiga ko'rsatish tizimi yozildi.
8.  **Gas Configuration**: `gasLimit` va `gasPrice` parametrlarini sozlash imkoniyati qo'shildi.

## Ishga tushirish:
1.  `npm install` - kutubxonalarni o'rnatish.
2.  `npm run dev` - loyihani ishga tushirish.
3.  MetaMask-da Localhost 8545 tarmog'iga ulaning.

## Texnologiyalar:
- HTML5 / CSS3 (Premium UI)
- TypeScript / Vite
- Web3.js
