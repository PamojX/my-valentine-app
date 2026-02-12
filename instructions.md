# 💘 GitHub Copilot Agent Prompt — Advanced Valentine Next.js App (With WhatsApp Confirmation)

## 🎯 Goal

Build a **romantic interactive Valentine web app** using:

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Deployable on Vercel
* Configurable via `.env` so others can reuse the project
* Modern, smooth, cinematic romantic UI
* Playful interaction (No button impossible to click)
* WhatsApp confirmation messages sent after YES selection

---

## 🧱 Tech Stack Requirements

Use:

* Next.js latest stable (App Router)
* TypeScript strict mode
* Tailwind CSS latest
* Framer Motion (animations)
* typewriter-effect (terminal typing animation)
* React Hooks only

Optional (If needed for WhatsApp sending backend):

* Next.js Route Handlers (API Routes)
* WhatsApp API Integration (Twilio OR WhatsApp Cloud API)

Project must be **Vercel ready**.

---

## 📁 Project Structure

```
/app
  /page.tsx                -> Terminal Landing Page
  /valentine/page.tsx      -> Main Valentine Question Page
  /api/send-whatsapp/route.ts -> Sends WhatsApp confirmation messages

/components
  TerminalWindow.tsx
  TypewriterScript.tsx
  ValentineButtons.tsx
  FloatingHearts.tsx
  RomanticBackground.tsx
  SuccessCelebration.tsx

/lib
  config.ts
  whatsapp.ts

/styles
  globals.css
```

---

## 🔐 Environment Variables (CRITICAL)

Create `.env.example` with:

```
NEXT_PUBLIC_MY_NAME=
NEXT_PUBLIC_GF_NAME=
NEXT_PUBLIC_GF_NICKNAME=
NEXT_PUBLIC_LOVE_SCRIPT=
NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE=
NEXT_PUBLIC_MEETING_VENUE=
NEXT_PUBLIC_MEETING_TIME=

# WhatsApp Messaging
WHATSAPP_API_PROVIDER=
WHATSAPP_API_TOKEN=
WHATSAPP_SENDER_NUMBER=

MY_WHATSAPP_NUMBER=
GF_WHATSAPP_NUMBER=

GF_CONFIRM_MESSAGE=
MY_CONFIRM_MESSAGE=
```

---

## ⚠️ Rules

* NEVER hardcode romantic text
* ALWAYS read from env via config helper
* Provide fallback values for development
* All personal data must come from env

---

## 🖥️ Landing Page — Terminal Love Assistant

### Visual Design

* Full pitch black background
* Terminal window centered
* Blinking cursor
* Subtle glow edges
* Modern glass effect

---

## 💻 Terminal Script Flow

Display sequence:

```
<MY_NAME>'s Valentine Assistant v1.0
Initializing romantic protocol...
Authenticating love signature...
```

Then:

```
Welcome Ms. <GF_NAME>

My master <MY_NAME> states...
```

Then type LOVE_SCRIPT using typewriter effect.

---

## 📱 WhatsApp Number Input Step

After typing completes:

Prompt:

```
Enter your WhatsApp number to continue:
(+COUNTRY_CODE prefilled visually)
```

Requirements:

* Numbers only input
* Enter key submits
* Navigate to `/valentine`
* Store number in localStorage

---

## 💖 Main Valentine Page

### Display

Main Question:

```
Will you be my Valentine, <GF_NICKNAME>?
```

Show:

Meeting Venue
Meeting Time

Background:

Floating hearts animation
Soft romantic gradient

---

## 🎮 Button Interaction Logic

### YES Button

* Center aligned
* Romantic gradient pink button
* If user hovers NO → YES scales bigger

On Click:

* Show success animation
* Show confirmation message UI
* Trigger WhatsApp API call

---

### NO Button (Impossible Button)

Rules:

* Detect cursor distance
* If cursor < 100px → move random position
* Must stay inside viewport
* Smooth Framer Motion animation

Mobile:

* Slowly drift away from touch

---

## 📲 WhatsApp Confirmation Logic

When YES is clicked:

Call API Route:

```
POST /api/send-whatsapp
```

Backend should:

Send TWO messages:

1️⃣ To Girlfriend
Use GF_CONFIRM_MESSAGE from env

2️⃣ To Me
Use MY_CONFIRM_MESSAGE from env

---

## 📡 WhatsApp Integration Requirements

Support one of:

* Twilio WhatsApp API
* Meta WhatsApp Cloud API

Implement inside:

```
/lib/whatsapp.ts
```

---

## ✨ Animation Requirements

Use Framer Motion for:

* Page transitions
* Button hover scaling
* Floating hearts
* Terminal fade in
* Success celebration

---

## 🎨 Design Style

Must feel:

* Premium romantic
* Cinematic
* Smooth micro interactions
* Apple-level smoothness

Color Style:

* Pink gradients
* Purple accents
* Soft glow highlights

---

## 📦 Extra Polish (If Possible)

* Background romantic music toggle
* Page loading transition
* Mobile-first design
* Accessibility labels

---

## 🔒 Code Quality Rules

Must:

* Use reusable components
* Strong TypeScript typing
* Clean folder structure
* No console logs in production
* Config driven architecture

---

## 🚀 Deployment Instructions

README must include:

### Setup

```
npm install
cp .env.example .env.local
npm run dev
```

### Deploy

Deploy to Vercel.

---

## ❤️ UX Success Criteria

User should feel:

* Special
* Emotionally touched
* Playful joy
* Surprise

---

## 🚫 Avoid

* Basic UI
* Hardcoded romantic text
* No animation pages
* Alert popups

---

## ⭐ Bonus

Add share link generator:

```
/valentine?from=<MY_NAME>
```

---

## 🧠 Coding Style

Write like:

* Senior Frontend Engineer
* Production ready
* Modular architecture

---

If anything is unclear:

Make the best romantic UX decision automatically.
