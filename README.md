

A web-based jam room booking and gear recommendation platform for **Soundbox Studio**, a hypothetical band rehearsal studio in Las Piñas City.
Academic project for **System Integration and Architecture** (BSIT), Southville International School and Colleges.

**Live prototype:** https://soundbox-studio-book.base44.app

## About

Soundbox Studio replaces a paper logbook and Messenger/phone bookings with a single system for the studio owner, staff, and musicians.

- **Clients (musicians or bands):** view rooms and rates, check availability, book a room, add rental gear, use the AI Tone Guide, and view, change, or cancel bookings in My Bookings.
- **Admins (studio owner or staff):** manage rooms and gear, confirm, complete, or cancel bookings, record payments, book for walk-in clients, and view the dashboard and reports.
- **AI Tone Guide:** a knowledge-based recommender. It takes a genre, up to five optional songs, and an instrument, then applies stored tone rules to the studio's inventory and returns gear that is in stock and free in the chosen time slot, with effect settings (gain, reverb, delay, EQ on a 1 to 10 scale), a tone note, and alternatives. Clients can adjust the settings with knobs, always within the stored ranges, and reset to the recommendation.
- **Booking statuses:** Pending, Confirmed, Completed, Cancelled.

## Tech stack

| Layer | Technology |
|---|---|
| Platform | Base44 (hosting, managed NoSQL database, authentication, backend functions) |
| Front end | React, Tailwind CSS, shadcn/ui, lucide-react icons |
| Routing / data calls | TanStack Router, TanStack Start server functions |
| AI model | Knowledge-based recommender running on the Base44 server (no outside AI service) |
| Method | Rapid Application Development (RAD) |

## What is in this repository

This is a **partial export** of the source code, copied from the Base44 code editor.

```
src/
  components/
    admin/
      GearManager.jsx           Add/edit gear: quantity, add-on price, active status, stock checks against upcoming bookings
      RoomManager.jsx           Add/edit rooms: size, hourly rate, active status, blocks deactivating rooms with upcoming bookings
      NotificationBell.jsx      Admin notifications for new online bookings, stored in the database
      RecordPaymentDialog.jsx   Admin records a payment (cash or reference number) for a booking
    auth/
      LoginPage.jsx             Client/Admin login with role-based redirect
      RegisterPage.jsx          Client registration with PH mobile number check, privacy notice, and email code verification
    booking/
      StepSchedule.jsx          Booking step 1: choose room, date, duration (1 to 4 hours), and start time
      SlotGrid.jsx              Start-time grid that disables slots already taken for the chosen room and duration
      GearSelector.jsx          Pick rental gear with live stock left per slot and quantity controls
      BookingSummary.jsx        Sticky summary of room, date, time, gear lines, and total price
      ClientProfileForm.jsx     Collects full name and mobile number so walk-in bookings can be matched to the client's account
      ToneSetupSummary.jsx      Shows the saved Tone Guide settings on the review and confirmation steps
      ConfirmationCard.jsx      Final confirmation for online and walk-in bookings, with next actions
    tone/
      StepRail.jsx              Progress rail for the three-step Tone Guide (Instruments, Setlist, Tone & gear)
      InstrumentPicker.jsx      Image-based, multi-select instrument cards
      SongToneCard.jsx          Per-song tone recommendation for each assigned instrument (song profile or genre fallback)
      InstrumentToneCard.jsx    Per-instrument blended recommendation across the whole setlist
      ToneSliders.jsx           Gain, Reverb, Delay, and EQ knobs with a reset to the recommended values
```

## Not included

- `src/components/tone/ToneKnob.jsx` (the knob control used by `ToneSliders.jsx`)
- `src/lib/` (including `server-fns`, `studio`, `booking-logic`, `utils`, and `AuthContext`), `src/routes/`, `src/components/ui/`, and shared components such as `StatusChip` and `ZoomImage`
- `base44/` (backend functions and entity definitions)
- Base44-generated sign-in scaffolding (multi-factor authentication screens, password reset, OAuth consent, auth layout). These files come from the Base44 platform template, not from the project team.

## Running it

This code depends on Base44 (`@/api/base44Client` and the entities `Room`, `GearItem`, `Booking`, `Notification`) and on the files listed under "Not included", so it runs inside the Base44 app and **cannot be run on its own from this repository**. Use the live prototype link above.

## Team

- Yuan Miguel V. Mendoza
- Chris Boen I. Magbuhos
- Timothy G. Sambat
- Ivan Junix V. Gaspar
- Princess Fiona O. Bofill

Submitted to Vergilio De Villa Jr., December 7, 2026.



<img width="1908" height="927" alt="image" src="https://github.com/user-attachments/assets/13c3abc9-107c-4101-be45-8b1863017b0e" />

<img width="1900" height="898" alt="image" src="https://github.com/user-attachments/assets/a1e300d5-75ea-403b-abad-ab27ce25bb24" />

<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0016" src="https://github.com/user-attachments/assets/13612ef7-37f1-477d-b435-f56477714554" /># Soundbox Studio Reservation System with AI Tone Guide

<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0019" src="https://github.com/user-attachments/assets/ed23c904-1bd4-463c-8dbd-ed9be36ec24a" />
![Uploading System Integration Finals (Thesis Format) <img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0018" src="https://github.com/user-attachments/assets/b2281059-5853-45d5-90b7-d2702036ac4e" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0017" src="https://github.com/user-attachments/assets/36c706fc-2d79-4de2-98ab-74cf84d3737b" />
(15)_page-0016.jpg…]()
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0015" src="https://github.com/user-attachments/assets/588dae16-743a-4555-86ee-c6733a8a537f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0014" src="https://github.com/user-attachments/assets/56d31d9a-a2c1-482a-a6ed-0d9973c7d33b" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0013" src="https://github.com/user-attachments/assets/c72883a0-423a-433f-a61f-830186df29d3" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0012" src="https://github.com/user-attachments/assets/0e598dc6-6fec-40dd-809c-cde5804c40a9" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0011" src="https://github.com/user-attachments/assets/41793645-64b5-4c14-bbe0-b9dcbcd8b235" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0010" src="https://github.com/user-attachments/assets/d21708c9-97aa-48bf-8b17-933892504d21" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0009" src="https://github.com/user-attachments/assets/7c9a38b7-f2cf-4596-b9dc-0c51afffe6d9" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0008" src="https://github.com/user-attachments/assets/80c844dc-ca27-45f1-8256-f1e9fa840dfc" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0007" src="https://github.com/user-attachments/assets/5ec18996-e7e4-478b-9292-fd39a1d0cdca" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0006" src="https://github.com/user-attachments/assets/6ea449cc-a5da-44b9-95dc-aa9051c0f9d2" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0005" src="https://github.com/user-attachments/assets/a61810fc-fb03-48ae-8b21-2a9928d06e4d" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0004" src="https://github.com/user-attachments/assets/14f93989-22ee-43b3-9d69-f089e9dc6516" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0003" src="https://github.com/user-attachments/assets/d4f3240a-c6f9-4e63-a335-6733498c9321" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0002" src="https://github.com/user-attachments/assets/b4aaa03b-ef04-417d-926e-9cfc5be36f69" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0001" src="https://github.com/user-attachments/assets/068792ae-3c72-4459-ae48-19a44ed36173" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0024" src="https://github.com/user-attachments/assets/4368a081-2164-4361-9665-78818993d400" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0023" src="https://github.com/user-attachments/assets/11421d1f-1d2f-4e6c-9b02-10444644552f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0022" src="https://github.com/user-attachments/assets/89a29358-ca32-4042-a4ab-898fa0de4171" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0021" src="https://github.com/user-attachments/assets/e0b3a3da-08d3-4fcd-9d81-4010e7516730" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0020" src="https://github.com/user-attachments/assets/51e5d7b9-a281-4691-b031-c403cf9971d7" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0073" src="https://github.com/user-attachments/assets/4dff492f-51eb-4953-8ca6-52b807dd597f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0072" src="https://github.com/user-attachments/assets/82968c48-4827-4a71-87f5-8e52d85a865a" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0071" src="https://github.com/user-attachments/assets/87731e1a-83f1-4cdd-89bc-e65a409b7a8b" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0070" src="https://github.com/user-attachments/assets/24e08b6e-2327-472a-afe1-94a0176002b6" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0069" src="https://github.com/user-attachments/assets/2184be86-496a-46a7-b3f1-9e18494e66a4" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0068" src="https://github.com/user-attachments/assets/ba013f4d-49dc-49d9-8d05-e55c8b7f8bca" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0067" src="https://github.com/user-attachments/assets/c7ac1a7f-d286-4784-8a78-f220e6838522" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0066" src="https://github.com/user-attachments/assets/62a8bff1-9151-4a4c-a3a2-62f7679933e3" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0065" src="https://github.com/user-attachments/assets/65792d7c-da42-4e2e-95a2-fe33796903fe" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0064" src="https://github.com/user-attachments/assets/481b2e64-3d51-406e-9bf7-aaff7b8f0051" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0063" src="https://github.com/user-attachments/assets/1d81b689-8984-49db-98b9-916385de87b3" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0062" src="https://github.com/user-attachments/assets/1c24a69f-4f60-464b-b4a4-49988eef7c8a" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0061" src="https://github.com/user-attachments/assets/6518e3a8-beb5-498e-a9f0-cb75fdc05cde" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0060" src="https://github.com/user-attachments/assets/c635040b-43dd-47b9-9b2c-b71759cd366e" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0059" src="https://github.com/user-attachments/assets/ad4f1cba-aafe-4016-aae5-67bbe6bbb5e6" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0058" src="https://github.com/user-attachments/assets/00b98a2f-6021-4997-b21b-8d927be3257c" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0057" src="https://github.com/user-attachments/assets/b38aec14-8001-475c-adc6-61c6509a03dc" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0056" src="https://github.com/user-attachments/assets/5beb113f-3fc7-40d0-a154-72654eafa421" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0055" src="https://github.com/user-attachments/assets/f915e28c-34ed-4ef5-ac29-4f68f5040346" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0054" src="https://github.com/user-attachments/assets/6a4d5b1a-6890-4fad-99ef-7df4f9c13eef" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0053" src="https://github.com/user-attachments/assets/454cd836-50cc-4250-97bb-15e47ca76f6f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0052" src="https://github.com/user-attachments/assets/5d03ca0e-afb3-4d02-8f15-ad2f155c3a4a" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0051" src="https://github.com/user-attachments/assets/cf89cc34-55b4-438c-ad9d-76e16a435627" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0050" src="https://github.com/user-attachments/assets/b94723a5-da23-4862-a8e4-3c548bf900cd" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0049" src="https://github.com/user-attachments/assets/cdcb32dd-8542-43a0-8466-aff23e74e269" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0048" src="https://github.com/user-attachments/assets/b2ac0f3e-7e58-41a3-b954-116de9eaa4b3" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0047" src="https://github.com/user-attachments/assets/1f447eb8-8971-4a7d-a17c-7aa48a7d1d9b" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0046" src="https://github.com/user-attachments/assets/4c29f299-ce9f-4319-90f5-2d0e5f20a1c4" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0045" src="https://github.com/user-attachments/assets/b3967a40-a3e3-4f78-b5e4-a86f7c948250" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0044" src="https://github.com/user-attachments/assets/4a25fe05-efc2-4548-a9f1-9c69a843489e" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0043" src="https://github.com/user-attachments/assets/bc6edf26-d562-4a5b-8c5e-903b5c40142f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0042" src="https://github.com/user-attachments/assets/24d09733-9091-47b2-9c49-37c5d639d21f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0041" src="https://github.com/user-attachments/assets/9bdcb8a1-0c17-4f8b-a101-33d9fa4ec75d" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0040" src="https://github.com/user-attachments/assets/010dfc0d-6d27-42a6-a34b-400e5403ffe2" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0039" src="https://github.com/user-attachments/assets/41b68358-b8e4-4074-a62e-7fcbec86025f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0038" src="https://github.com/user-attachments/assets/c701fb68-8822-42af-970a-24575d4825b2" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0037" src="https://github.com/user-attachments/assets/85815447-187e-4543-b997-4141f7dd3f02" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0036" src="https://github.com/user-attachments/assets/44981cda-61a6-435f-a50d-6f0b5b684bbc" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0035" src="https://github.com/user-attachments/assets/be10fb6f-88cc-409f-ada2-df5d091de3f3" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0034" src="https://github.com/user-attachments/assets/f1a6c845-bd80-4061-b0ac-a239f5570a6f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0033" src="https://github.com/user-attachments/assets/ad7c6f82-e561-4fcc-94e7-2ea0386ec9a2" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0032" src="https://github.com/user-attachments/assets/ae25d49d-0602-4598-89c1-ce72d95f6ff0" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0031" src="https://github.com/user-attachments/assets/c6d5d1e5-7353-4772-8ed8-64f62c93726c" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0030" src="https://github.com/user-attachments/assets/a1bbcc76-6328-434b-8638-a748d007e95f" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0029" src="https://github.com/user-attachments/assets/0b43091c-0615-4da1-baac-1db026598d10" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0028" src="https://github.com/user-attachments/assets/78846800-ec19-4a58-9628-fce8ff589b2a" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0027" src="https://github.com/user-attachments/assets/38dc6273-2b5f-43c1-a85b-514e917c8911" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0026" src="https://github.com/user-attachments/assets/027cc947-8923-41aa-9d30-961469a43526" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0025" src="https://github.com/user-attachments/assets/87adf98c-d502-4fae-9357-4db29c801b4b" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0076" src="https://github.com/user-attachments/assets/04f59601-06b3-471e-9f74-3f254e1c43d4" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0075" src="https://github.com/user-attachments/assets/65b7289b-412d-4312-bc20-f4da5ceceec9" />
<img width="1275" height="1650" alt="System Integration Finals (Thesis Format) (15)_page-0074" src="https://github.com/user-attachments/assets/b427b10c-9e7d-4f5a-81b9-83d2089554a8" />





