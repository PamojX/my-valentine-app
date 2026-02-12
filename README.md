# 💘 My Valentine App

A romantic interactive Valentine web app built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Features a terminal-style landing page with typewriter effects, a playful "impossible to click" No button, and WhatsApp confirmation messages.

## Features

- **Terminal Landing Page** — cinematic typewriter animation with love script
- **Playful Buttons** — the No button runs away from the cursor
- **Floating Hearts** — animated heart particles throughout
- **WhatsApp Integration** — sends confirmation messages via Twilio or Meta Cloud API
- **Fully Configurable** — all personal text driven via environment variables
- **Share Link** — `/valentine?from=YourName`
- **Mobile-First** — responsive and touch-friendly
- **Vercel Ready** — deploy in minutes

## Setup

```bash
npm install
cp .env.example .env.local
# Fill in your values in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_MY_NAME` | Your name |
| `NEXT_PUBLIC_GF_NAME` | Her full name |
| `NEXT_PUBLIC_GF_NICKNAME` | Her nickname / pet name |
| `NEXT_PUBLIC_LOVE_SCRIPT` | The love message typed in the terminal |
| `NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE` | Country code (e.g. `1`, `44`, `91`) |
| `NEXT_PUBLIC_MEETING_VENUE` | Date venue |
| `NEXT_PUBLIC_MEETING_TIME` | Date time |
| `WHATSAPP_API_PROVIDER` | `twilio` or `meta` |
| `WHATSAPP_API_TOKEN` | API token (Twilio: `SID:TOKEN`, Meta: bearer token) |
| `WHATSAPP_SENDER_NUMBER` | Sender phone number |
| `MY_WHATSAPP_NUMBER` | Your WhatsApp number |
| `GF_WHATSAPP_NUMBER` | Her WhatsApp number |
| `GF_CONFIRM_MESSAGE` | Message sent to her on YES |
| `MY_CONFIRM_MESSAGE` | Message sent to you on YES |

## Deploy to Vercel

1. Push to GitHub
2. Import in [Vercel](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy

## Tech Stack

- Next.js (App Router)
- TypeScript (strict)
- Tailwind CSS
- Framer Motion

## License

MIT
