# SubTrack — Subscription & Renewal Tracker

A lightweight, zero-login web application for tracking recurring subscriptions, monthly/yearly totals, and upcoming renewals — built as a portfolio project with **Java (Spring Boot)**, **Spring Data JPA**, **PostgreSQL**, and **React**

## Design Preview (Figma)

https://www.figma.com/proto/L1RymRXp2RZJ4zheF3eZ5k/SubTrack?node-id=0-1&t=bpiEivyW0surm5NW-1

## Planned Tech Stack & Structure

- **Backend:** Java 21, Spring Boot, Spring Web, Spring Data JPA, Bean Validation
- **Database:** PostgreSQL
- **Frontend:** React (Vite)
- **Repository layout:**
  - `backend/` — REST API & business logic
  - `frontend/` — web UI

## Planned MVP Scope (No Login Required)

- Create a private board accessible via a unique UUID link
- Add, edit, and delete subscriptions (`service`, `category`, `monthly`/`quarterly`/`yearly`, `amount`, `nextDueDate`)
- Calculate monthly/yearly totals (starting with `USD` on MVP) and highlight renewals due soon
- Use AI helper: paste an email/invoice snippet to pre-fill subscription fields as JSON
  
## Post-Mortem & Final Presentation

At the end of this build, I will attach a **final presentation** showing:
- What the original plan was
- How the app turned out in practice
- What problems I ran into and how I solved them
- Which exact tools, stack, and services I ended up using

## Future Improvements

I will also document **how this app can be improved in the future**, including:
- Currency switching (replacing hardcoded `USD` with selectable currencies like `PLN`, `EUR`)
- PDF export (downloading a summary report or subscription list as a PDF)
- Automated renewal reminders
- Authentication & user accounts

## Security & Privacy

- **Zero-login / UUID boards:** Board links act as bearer secrets—anyone with the UUID URL can read or modify its subscriptions. Do not store sensitive financial credentials, card numbers, or personal PII
