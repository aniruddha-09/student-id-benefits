# Student ID Benefits

**Live site: https://student-id-benefits.vercel.app**

See what your student ID gets you in India: free software, bus and metro passes, flight fares, cheaper music, laptop discounts and more.

![The student ID card next to a sheet of benefits](docs/home.png)

![A filled card with picked benefits stuck on it](docs/picked.png)

## What it does

- **Fill in a student ID card.** Age, course, city, and whether you have a college email. The list narrows as you type.
- **Pick what you want.** Each benefit is a sticker that peels off the sheet and sticks to your card.
- **Get a list you can use.** What to bring, the steps, the official link and what each benefit saves you in a year.
- **Works without a college email.** Benefits that insist on one are kept apart, so you know what to ask your college for.
- **Says why not.** Benefits that don't fit you are listed with the reason.
- **Private.** Your details stay in the browser. There is no server, account or tracking.

## How it works

The 38 benefits are data in `src/lib/benefits.ts`, each with its rules, papers, steps and source. `src/lib/match.ts` checks them against the card. Offers with an end date disappear by themselves the day after.

Only benefits with a known normal price count towards the yearly saving. For travel discounts it uses the amount you type.

## Run it

```bash
npm install
npm run dev
```

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Limits

- Offers were looked up on 23 December 2026 and can change. Every benefit links to its source.
- City passes cover Mumbai, Pune, Nagpur, Delhi, Bengaluru, Hyderabad, Chennai, Kochi and Kolkata, plus state buses in Maharashtra and Karnataka.
- It is not connected to any of the companies listed.

Built with Next.js, React and TypeScript.
