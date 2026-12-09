# Soundbox Studio Reservation System with AI Tone Guide

A web-based jam room booking and gear recommendation platform for **Soundbox Studio**, a hypothetical band rehearsal studio in Las Piñas City.
Academic project for **System Integration and Architecture** (BSIT), Southville International School and Colleges.

**Live prototype:** https://soundbox-studio-book.base44.app

## About

Soundbox Studio replaces a paper logbook and Messenger/phone bookings with a single system for the studio owner, staff, and musicians.

- **Clients (musicians or bands):** view rooms and rates, check availability, book a room, add rental gear, use the AI Tone Guide, and view, change, or cancel bookings in My Bookings.
- **Admins (studio owner or staff):** manage rooms and gear, confirm, complete, or cancel bookings, record payments, book for walk-in clients, and view the dashboard and reports.
- **AI Tone Guide:** a knowledge-based recommender. It takes a genre, up to five optional songs, and an instrument, then applies stored tone rules to the studio's inventory and returns gear that is in stock and free in the chosen time slot, with effect settings (gain, reverb, delay, EQ on a 1 to 10 scale), a tone note, and alternatives.
- **Booking statuses:** Pending, Confirmed, Completed, Cancelled.

## Tech stack

| Layer | Technology |
|---|---|
| Platform | Base44 (hosting, managed NoSQL database, authentication, backend functions) |
| Front end | React, Tailwind CSS, shadcn/ui |
| Routing / data calls | TanStack Router, TanStack Start server functions |
| AI model | Knowledge-based recommender running on the Base44 server (no outside AI service) |
| Method | Rapid Application Development (RAD) |

## What is in this repository

This is a **partial export** of the source code, copied from the Base44 code editor.

```
src/
  components/
    admin/
      GearManager.jsx          Add/edit gear: quantity, add-on price, active status, stock checks against upcoming bookings
      RoomManager.jsx          Add/edit rooms: size, hourly rate, active status, blocks deactivating rooms with upcoming bookings
      NotificationBell.jsx     Admin notifications for new online bookings, stored in the database
      RecordPaymentDialog.jsx  Admin records a payment (cash or reference number) for a booking
    auth/
      LoginPage.jsx            Client/Admin login with role-based redirect
      RegisterPage.jsx         Client registration with PH mobile number check, privacy notice, and email code verification
```

## Not included

- `src/components/booking/` (booking wizard, slot grid, gear selector, confirmation card)
- `src/components/tone/` (AI Tone Guide screens)
- `src/lib/` (including `server-fns` and `studio` helpers), `src/routes/`, `src/components/ui/`
- `base44/` (backend functions and entity definitions)
- Base44-generated sign-in scaffolding (multi-factor authentication screens, password reset, OAuth consent, auth layout). These files come from the Base44 platform template, not from the project team.

## Running it

This code depends on Base44 (`@/api/base44Client` and the entities `Room`, `GearItem`, `Booking`, `Notification`), so it runs inside the Base44 app and **cannot be run on its own from this repository**. Use the live prototype link above.

## Team

- Yuan Miguel V. Mendoza
- Chris Boen I. Magbuhos
- Timothy G. Sambat
- Ivan Junix V. Gaspar
- Princess Fiona O. Bofill

Submitted to Vergilio De Villa Jr., December 7, 2026.

<img width="1908" height="927" alt="image" src="https://github.com/user-attachments/assets/13c3abc9-107c-4101-be45-8b1863017b0e" />

<img width="1900" height="898" alt="image" src="https://github.com/user-attachments/assets/a1e300d5-75ea-403b-abad-ab27ce25bb24" />




