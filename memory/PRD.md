# immoriya Projektentwicklung GmbH - Product Requirements Document

## Projektübersicht
**Projektname**: immoriya Holding Website
**Datum**: April 2026
**Status**: Frontend MVP + Backend Kontaktformular implementiert

## Original Problem Statement
Erstelle eine premium, elegante Real Estate Holding Website für "immoriya Projektentwicklung GmbH" in Osnabrück. Das Design muss visuell dem interaktiven Album-Stil Layout von "Google Stitch" ähneln (große Bilder, horizontales Scrollen, sehr visuell). Es fungiert als digitale Visitenkarte, NICHT als direktes Verkaufstool (KEINE aggressiven Sales CTAs).

**Unternehmensstruktur (korrigiert)**:
- **immoriya** (Strategische Holding ONLY) - Keine operative Tätigkeit
- **Energiya GmbH** (100% Tochter) - Energetische Sanierung für Dritte
- **MK Immobilienverwaltung GmbH** (100% Tochter) - Verwaltung EIGENER Immobilien + Monteurunterkünfte
- **MYNAH GmbH** (51% Beteiligung) - Immobilienhandel & Fix&Flip & Zwangsversteigerungen

## Architektur
**Tech Stack**:
- Frontend: React 19, Tailwind CSS, shadcn/ui, embla-carousel-react (Google Stitch Style)
- Backend: FastAPI mit MongoDB
- Database: MongoDB
- Deployment: Emergent Platform

## Kernfunktionalitäten

### ✅ Implementiert (April 2026)

#### 1. Frontend - Google Stitch Album Style
- **Home Page**: Hero Carousel mit 4 Bildern von Mariya Düselder
- **Holding Section**: Nur strategische Führung (keine operative Tätigkeit)
- **Unternehmensgruppe**: Dynamische CompanyPage für alle Subsidiaries
- **Album-Style UI**: Horizontales Scrolling mit embla-carousel-react

#### 2. Company Pages (Dynamisch)
- **Energiya GmbH**: Energetische Sanierung, Link zu energiya.immoriya.de
- **MYNAH GmbH**: Immobilienhandel, Fix&Flip, Zwangsversteigerungen
- **MK Immobilienverwaltung GmbH**: Eigene Immobilien, Monteurunterkünfte

#### 3. Kontaktseite
- Vollständiges Kontaktformular
- WhatsApp-Button (+491725606623)
- Direkter Kontakt mit korrekten E-Mails
- Öffnungszeiten

#### 4. Backend - Contact Form API
- **POST /api/contact**: Speichert Anfragen in MongoDB
- **GET /api/contact/inquiries**: Admin-Endpoint für alle Anfragen
- Automatisches Routing basierend auf Betreff:
  - sanierung → energiya@immoriya.de
  - verkauf → mynah@immoriya.de
  - monteurvermietung → buchung@mkimmobilienverwaltung.de
  - sonstiges → mariya@immoriya.de
- SendGrid-Integration vorbereitet (benötigt API-Key)

#### 5. Impressum & Datenschutz
- Kombinierte Seite, lädt von oben nach unten
- Korrekte HRB-Nummern für alle Firmen

#### 6. Design
- 30% kleinerer Text, elegant
- Keine aggressiven Sales CTAs
- WhatsApp Integration
- Realistische deutsche Backsteingebäude-Bilder

### ⏳ Ausstehend

#### P0 (Kritisch)
- [x] ~~Backend für Kontaktformular~~ ✅
- [ ] SendGrid API-Key für E-Mail-Versand (vom Nutzer benötigt)
- [ ] Google Maps Integration

#### P1 (Nach Go-Live)
- [ ] CMS-fähige Struktur für Projektreferenzen
- [ ] SEO Meta Tags
- [ ] Schema.org Markup

#### P2 (Nice to have)
- [ ] Admin Panel
- [ ] Newsletter Integration

## API Endpoints

| Endpoint | Method | Beschreibung |
|----------|--------|--------------|
| `/api/contact` | POST | Kontaktformular absenden |
| `/api/contact/inquiries` | GET | Alle Anfragen abrufen |
| `/api/status` | GET/POST | Health Check |

## Datenmodelle

### ContactInquiry
```json
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "phone": "string (optional)",
  "subject": "string",
  "message": "string",
  "company_id": "string (optional)",
  "recipient_email": "string",
  "status": "pending|saved|sent",
  "email_sent": "boolean",
  "created_at": "datetime"
}
```

## Firmen-Kontaktdaten

| Firma | E-Mail | Adresse |
|-------|--------|---------|
| immoriya (Holding) | mariya@immoriya.de | Dammstraße 2, 49084 Osnabrück |
| Energiya GmbH | energiya@immoriya.de | Pagenstecherstraße 65 A, 49090 Osnabrück |
| MYNAH GmbH | mynah@immoriya.de | Pagenstecherstraße 65 A, 49090 Osnabrück |
| MK Immobilienverwaltung GmbH | buchung@mkimmobilienverwaltung.de | Darumer Straße 16B, 49086 Osnabrück |

**Telefon/WhatsApp**: +49 172 560 66 23

## Technische Hinweise
- Frontend URL: REACT_APP_BACKEND_URL aus .env
- Backend läuft auf Port 8001
- MongoDB: MONGO_URL aus backend/.env
- SendGrid: Benötigt SENDGRID_API_KEY und SENDER_EMAIL in backend/.env

---

**Letztes Update**: April 2026
**Version**: 2.0 (Frontend MVP + Backend Contact Form)
