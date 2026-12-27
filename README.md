<div align="center">

# Manish AI

### Stop losing customers on WhatsApp.
AI assistants that answer your customers in seconds, 24×7, in **Hindi, English and Hinglish**.

[![Website](https://img.shields.io/badge/🌐_manishai.xyz-6C8EEF?style=for-the-badge)](https://manishai.xyz)
[![Email](https://img.shields.io/badge/hello@manishai.xyz-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:hello@manishai.xyz)

</div>

---

## 💼 What We Do

We build an AI assistant on your **existing WhatsApp number**. It replies with your prices, your offers and your tone, and you can step into any chat when it matters.

- ⚡ **Instant replies**: prices, timings, offers and FAQs, at any hour
- 🎯 **Lead capture**: name, need and city, sorted by seriousness
- 📅 **Orders and bookings**: collects details and confirms
- 🔔 **Follow-ups**: reminds customers who went quiet
- 🙋 **You stay in control**: see every chat, pause any time
- 📊 **Daily summary**: today's leads, orders and pending items

**Works for** shops and manufacturers, clinics and services, and corporate / B2B teams. Same assistant, trained on your business.

## 🚀 How It Starts

| 1. You share | 2. We build | 3. You test | 4. Go live |
|---|---|---|---|
| Price list, FAQs, timings | Set-up, tone, WhatsApp approval | We tweak until you love it | About 7 working days |

You only share information and approve. We handle the rest. No lock-in: cancel with 30 days' notice.

---

## 🔗 Links

| | |
|---|---|
| 🌐 Website | [manishai.xyz](https://manishai.xyz) |
| 📧 Email | [hello@manishai.xyz](mailto:hello@manishai.xyz) |
| 🤖 WhatsApp AI Agent (open source) | [github.com/ManishMandrai/AI_Agent](https://github.com/ManishMandrai/AI_Agent) |
| 👨‍💻 Built by | [Manish Kumar](https://devmanishhh.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/manish-mandrai/) · [GitHub](https://github.com/ManishMandrai) |

---

## 🛠️ About This Repo

The source for the [manishai.xyz](https://manishai.xyz) landing page, built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion**, deployed on Vercel. The site chat calls `/api/chat`, which needs an AI provider key: copy `.env.example` to `.env.local` locally, and set the same variables in Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

All copy (nav, services, steps, FAQ, chat messages) lives in `lib/data.ts`. Edit it there, not inside components. Brand colors are in `tailwind.config.ts`, and the Inter font loads through `next/font/google`.

```
app/          layout, page, global styles
components/   Navbar · Hero · ChatWidget · Pricing · Services · HowItWorks · About · FAQ · CTA · Footer
lib/data.ts   all site content
```

---

<div align="center">

*Your number. Your data. Your assistant.*

</div>
