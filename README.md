# Simplilearn Executive Roundtable Landing Page

A responsive landing page for the Simplilearn Executive Roundtable event, built with Next.js and Tailwind CSS.

**Live Demo**: [View Deployment](https://simplilearn-landing-page-sepia.vercel.app/)

## Features
- **Responsive Layout**: Customized layouts for Desktop (`md:`) and Mobile views.
- **Typography**: Uses `Satoshi` font via CDN.

## Tech Stack
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: `lucide-react`
- **Language**: TypeScript

## Verification Proof
**Airtable Integration**: Form submissions successfully recorded.
![Airtable Proof](public/airtable-proof.png)

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in the browser.


## Project Structure
- `src/components/layout`: Header, Footer.
- `src/components/sections`: Hero, Intro, Exploration, Speakers, Insights, Agenda.
- `src/components/forms`: RSVPForm.
- `src/components/ui`: Reusable UI elements (Button).
- `src/app/page.tsx`: Main landing page composition.
