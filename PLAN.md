# Sajilo Sarkari — Product Plan

## Problem
Getting citizenship, passport, license renewal, land registration (malpot) or
ward recommendation means several trips, unclear document lists, unclear fees,
wrong counter, long queues, and dependence on middlemen (dalal).

## Promise
"Before you leave home, know exactly: documents, fee, office, counter, and
how long the queue is today." In Nepali and English, with voice for people
who cannot read well.

## Users
- First-time applicants (students, young citizens)
- Parents / older citizens (big buttons, voice, Nepali first)
- People travelling from village to district headquarters / Kathmandu
- Tenants and migrants who do not know their ward / office

## Phases

### Phase 1 — MVP (this package)
8 services, Kathmandu Valley offices, checklist + documents + fee warning +
counter + print + voice (web), live queue reports, offices filter, token
reminder + official links, anti-dalal report, admin dashboard, web + mobile.

### Phase 2 — Trust and coverage
- Verify every service against official source, publish verification date
- Add districts one by one (start where users request most)
- Queue confidence improvement: photo proof optional, rate limit, abuse filter
- SMS / notification reminder for appointment date
- Offline checklist in mobile app

### Phase 3 — Partnerships
- Approach ward offices / municipalities for verified data
- Real token booking only with written office permission / API
- Help desk partnerships (cyber cafe, ward office notice board QR code)

### Phase 4 — Scale
- More services: marriage registration, company registration, driving trial,
  national ID, social security, scholarship forms
- Analytics: which service confuses people most, which office queue is worst
- Open data page for researchers and journalists

## Data verification process (most important part)
Wrong fee or wrong document = user loses a full day. So:
1. Source hierarchy: official gazette / ministry site > office notice board
   photo > office staff confirmation > user report.
2. Every service record stores: official source URL, last verified date,
   verified by whom.
3. Re-verify fees and documents every 3 months, and immediately after budget
   speech / rule change news.
4. User "wrong info" reports go to admin queue; fix within 48 hours or mark
   service "under re-verification".
5. Never present demo / unverified data as fact. Label it clearly.

## Anti-dalal trust rules
- Show official fee prominently; message: "Pay only at official counter /
  bank / online. Always take receipt (rasid)."
- Anonymous dalal reporting; never publish reporter identity.
- No paid "fast service" agents inside app, ever.
- No collecting citizenship number, passport number or OTP from users.
- Queue reports expire in 4 hours; confidence shown; admin can hide fake ones.

## Token booking honesty rule
We do not claim official booking without government permission. Until then:
official link + reminder only. This protects users and the product's trust.

## Success measures
- Checklist completion rate
- "Saved one trip" user feedback
- Queue report freshness per office
- Wrong-info reports fixed on time
- Nepali language + voice usage share

## Risks
- Rule/fee changes making data stale -> verification process above
- Fake queue reports -> expiry, confidence, moderation, rate limits later
- Offices objecting -> position as citizen guide, link to official sources,
  seek partnership, never impersonate government
- Privacy -> collect minimum data, no document numbers
