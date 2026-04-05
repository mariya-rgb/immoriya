# immoriya Projektentwicklung GmbH - Product Requirements Document

## Projektübersicht
**Projektname**: immoriya Holding Website
**Datum**: April 2026
**Status**: MVP Fertig (Frontend + Backend + SEO)

## Original Problem Statement
Premium, elegante Real Estate Holding Website für "immoriya Projektentwicklung GmbH" in Osnabrück im "Google Stitch" Album-Stil. Digitale Visitenkarte ohne aggressive Sales CTAs.

**Unternehmensstruktur**:
- **immoriya** (Strategische Holding ONLY)
- **Energiya GmbH** (100% Tochter) - Energetische Sanierung
- **MK Immobilienverwaltung GmbH** (100% Tochter) - Eigene Immobilien + Monteurunterkünfte  
- **MYNAH GmbH** (51% Beteiligung) - Immobilienhandel & Zwangsversteigerungen

## Architektur
- Frontend: React 19, Tailwind CSS, shadcn/ui, embla-carousel-react, react-helmet-async
- Backend: FastAPI mit MongoDB
- Deployment: Emergent Platform

## ✅ Implementiert (April 2026)

### Frontend
- [x] Google Stitch Album-Style mit embla-carousel
- [x] Alle Company Pages (Holding, Energiya, MYNAH, MK)
- [x] Kontaktseite mit funktionierendem Formular
- [x] WhatsApp-Button Integration
- [x] Google Maps Integration (echte Karte)
- [x] Impressum & Datenschutz
- [x] Cookie Consent Banner

### Backend
- [x] POST /api/contact - Speichert Anfragen in MongoDB
- [x] GET /api/contact/inquiries - Admin Endpoint
- [x] Intelligentes E-Mail-Routing nach Betreff
- [x] SendGrid-Integration vorbereitet

### SEO
- [x] Meta Tags (Title, Description, Keywords)
- [x] Open Graph Tags (Facebook/LinkedIn)
- [x] Twitter Cards
- [x] Schema.org LocalBusiness Markup
- [x] Schema.org Organization Markup
- [x] Canonical URLs
- [x] German Language Tag (lang="de")

### Admin
- [x] /admin/anfragen - Übersicht aller Kontaktanfragen

## API Endpoints

| Endpoint | Method | Beschreibung |
|----------|--------|--------------|
| `/api/contact` | POST | Kontaktformular absenden |
| `/api/contact/inquiries` | GET | Alle Anfragen (Admin) |

## Ausstehend

### Vom Nutzer benötigt
- [ ] SendGrid API-Key für echten E-Mail-Versand

### Optional (Backlog)
- [ ] Blog/Ratgeber Section
- [ ] Newsletter Integration
- [ ] Social Media Integration
- [ ] Mehr Projektbilder

## Firmen-Kontaktdaten

| Firma | E-Mail |
|-------|--------|
| immoriya (Holding) | mariya@immoriya.de |
| Energiya GmbH | energiya@immoriya.de |
| MYNAH GmbH | mynah@immoriya.de |
| MK Immobilienverwaltung GmbH | buchung@mkimmobilienverwaltung.de |

**Telefon/WhatsApp**: +49 172 560 66 23

## Technische Hinweise
- Admin-Seite: `/admin/anfragen`
- SendGrid aktivieren: `SENDGRID_API_KEY` und `SENDER_EMAIL` in `/app/backend/.env`
- SEO-Komponente: `/app/frontend/src/components/SEOHead.jsx`

---
**Version**: 3.0 (MVP Complete)
**Letztes Update**: April 2026
