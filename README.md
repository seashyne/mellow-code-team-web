# Mellow Code Team Website

เว็บรับงานของ Mellow Code Team สร้างด้วย React, Vite, Bun และ Three.js

## Run

```powershell
cd "Mellow code/react-vite"
bun install
bun run dev
```

เปิดเว็บที่ `http://127.0.0.1:5173/`

## Build

```powershell
cd "Mellow code/react-vite"
bun run build
```

## Lead Form

คัดลอก `Mellow code/react-vite/.env.example` เป็น `.env` แล้วตั้งค่า:

```env
VITE_LEAD_EMAIL=hello@mellowcodeteam.com
VITE_LEAD_WEBHOOK_URL=
```

ถ้า `VITE_LEAD_WEBHOOK_URL` ว่าง ฟอร์มจะเปิดอีเมล draft และเก็บ lead สำรองใน browser
