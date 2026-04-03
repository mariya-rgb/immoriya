# immoriya Projektentwicklung GmbH - Product Requirements Document

## Projektübersicht
**Projektname**: immoriya Holding Website
**Datum**: Januar 2026
**Status**: Frontend MVP Complete

## Original Problem Statement
Erstelle eine hochwertige, moderne, vertrauensbildende Website für die Holding „immoriya Projektentwicklung GmbH" mit Fokus auf Osnabrück und Umgebung.

Die Website soll als HAUPTSEITE der Unternehmensgruppe fungieren und die Submarke Energiya strategisch einordnen.

## Architektur
**Tech Stack**:
- Frontend: React 19, Tailwind CSS, shadcn/ui Components
- Backend: FastAPI (noch nicht implementiert)
- Database: MongoDB (noch nicht implementiert)
- Deployment: Emergent Platform

## User Personas
1. **Immobilieneigentümer** - Benötigen Sanierung/Modernisierung
2. **Immobilienverkäufer** - Möchten Objekte verkaufen
3. **Investoren/Kapitalpartner** - Suchen Beteiligungsmöglichkeiten
4. **Käufer** - Interessiert an entwickelten Immobilien
5. **B2B-Partner** - Makler, Architekten, Handwerker, Banken
6. **Gewerbemieter** - Monteurzimmer/Kurzzeitmiete

## Kernfunktionalitäten

### ✅ Was wurde implementiert (Januar 2026)

#### 1. Frontend-Struktur
- **Startseite (Home)**
  - Hero Section mit klarer Positionierung
  - Leistungsübersicht (8 Services Cards)
  - Unternehmensgruppen-Visualisierung
  - "Warum immoriya" Section (5 Argumente)
  - Projektgalerie (6 Projekte)
  - Energiya Highlight Section
  - Osnabrück-Lokalbezug Section
  - Kontakt CTA

- **Leistungsseiten (8 Seiten)**
  - Projektentwicklung Osnabrück
  - Neubau Osnabrück
  - Sanierung Osnabrück
  - Energetische Sanierung Osnabrück
  - Dachausbau & Innenausbau Osnabrück
  - Immobilienhandel Osnabrück
  - Immobilienverwaltung Osnabrück
  - Monteurvermietung Osnabrück
  - Jeweils mit: Hero, Features, FAQs, Sidebar-CTA

- **Unternehmensgruppe**
  - Holding-Visualisierung
  - 3 Tochtergesellschaften (Energiya, MK, MYNAH)
  - Vorteile der Holding-Struktur
  
- **Projekte**
  - 6 Referenzprojekte mit Details
  - Status-Filter (In Planung, In Umsetzung, Abgeschlossen)
  - Projekttypen-Übersicht

- **Über uns**
  - Unternehmensgeschichte
  - Werte und Arbeitsweise
  - Fotos der Geschäftsführerin (4 Bilder integriert)

- **Kontakt**
  - Kontaktformular (Mock)
  - Direktkontakt-Informationen
  - Google Maps Platzhalter
  - Öffnungszeiten

#### 2. Design System
- **Farben**: 
  - Primary: #3498DB (Blue)
  - Secondary: #000000 (Black)
  - Background: #FFFFFF (White)
  - Accents: Blue-50, Gray-50
  
- **Typografie**: System Fonts (Inter fallback)

- **Komponenten**: 
  - shadcn/ui Cards
  - shadcn/ui Buttons
  - shadcn/ui Accordion (FAQs)
  - shadcn/ui Select, Input, Textarea
  - Custom Header mit Dropdown-Navigation
  - Custom Footer mit 4-Spalten-Layout

#### 3. Mock Data
Alle Daten sind aktuell in `/app/frontend/src/data/mockData.js`:
- Unternehmensinformationen
- 8 Services mit Details
- Unternehmensstruktur (Holding + 3 Subsidiaries)
- 5 "Warum immoriya" Argumente
- 6 Projekte
- FAQs für Services
- Testimonials

#### 4. Assets Integration
- Logo: Integriert
- Geschäftsführerin Fotos: 4 Bilder integriert
- Architekturbilder: 15 hochwertige Unsplash/Pexels Bilder

### ⏳ Was noch zu implementieren ist

#### Backend Development (Phase 2)
1. **API Endpoints**
   - POST /api/contact - Kontaktformular-Submission
   - GET /api/projects - Projekte abrufen
   - GET /api/services - Services abrufen
   - POST /api/newsletter - Newsletter-Anmeldung (optional)

2. **Database Models**
   - Contact Submissions
   - Projects
   - Services (falls CMS gewünscht)

3. **Email Integration**
   - Kontaktformular → Email-Versand
   - Empfangsbestätigung an Absender

4. **Content Management**
   - Admin Panel für Projekte (optional)
   - Bildupload für Projekte

#### Weitere Features (Phase 3)
- Google Maps Integration (echte Karte statt Platzhalter)
- SEO Optimierung:
  - Meta Tags für alle Seiten
  - Schema.org Markup (LocalBusiness, Organization)
  - Sitemap.xml
  - robots.txt
- Analytics Integration (Google Analytics / Matomo)
- Cookie Consent Banner (DSGVO)
- Impressum & Datenschutz (finale Texte)
- Performance Optimierung
  - Image Lazy Loading
  - Code Splitting

## SEO-Strategie
**Ziel**: Lokale Sichtbarkeit in Osnabrück

**Keywords**:
- Projektentwicklung Osnabrück
- Bauträger Osnabrück
- Neubau Osnabrück
- Sanierung Osnabrück
- Altbausanierung Osnabrück
- Energetische Sanierung Osnabrück
- Dachausbau Osnabrück
- Innenausbau Osnabrück
- Immobilienhandel Osnabrück
- Immobilienverwaltung Osnabrück
- Monteurzimmer Osnabrück

**URL-Struktur**: Alle URLs SEO-optimiert mit lokalem Bezug
- /projektentwicklung-osnabrueck
- /neubau-osnabrueck
- etc.

## Content Placeholders
**Zu ersetzen durch echte Daten**:
- [ ] Firmenadresse (aktuell: "Musterstraße XX, 49074 Osnabrück")
- [ ] Telefonnummer (aktuell: "+49 541 XXX XXXX")
- [ ] E-Mail (aktuell korrekt: "kontakt@immoriya.de")
- [ ] Impressum Volltext
- [ ] Datenschutz Volltext
- [ ] Öffnungszeiten (aktuell Mock)

## Prioritized Backlog

### P0 (Kritisch - vor Go-Live)
1. Echte Kontaktdaten einpflegen
2. Impressum & Datenschutz finalisieren
3. Backend für Kontaktformular
4. Google Maps Integration
5. Cookie Consent Banner

### P1 (Hoch - nach Go-Live)
1. SEO Meta Tags vervollständigen
2. Schema.org Markup
3. Analytics Integration
4. Performance Optimierung
5. Weitere Projektbilder hochladen

### P2 (Medium - Nice to have)
1. Admin Panel für Projekte
2. Blog/Ratgeber Section
3. Newsletter Integration
4. Social Media Integration
5. Testimonials Slider
6. Video-Intros für Services

## Next Steps
1. **Content Review**: Kunde prüft alle Texte und Bilder
2. **Kontaktdaten**: Finale Adressen, Telefon, E-Mail einpflegen
3. **Backend Development**: Kontaktformular-API implementieren
4. **Testing**: Cross-Browser Testing, Mobile Testing
5. **SEO**: Meta Tags und Schema Markup hinzufügen
6. **Go-Live**: Domain-Verbindung, SSL, DNS

## Design Guidelines
- **Hochwertig**: Premium-Look, kein Handwerker-Feeling
- **Modern**: Klare Typografie, viel Weißraum
- **Vertrauensstark**: Professionelle Bildsprache
- **Lokal**: Osnabrück-Bezug durchgängig
- **Unternehmerisch**: Schnell, pragmatisch, kompetent

## Technische Notizen
- Hot Reload aktiv für Frontend
- Alle shadcn Components in `/app/frontend/src/components/ui/`
- Logo Blue: #3498DB
- Mobile-First Approach
- Keine npm verwenden, nur yarn
- Backend URL über .env: REACT_APP_BACKEND_URL

---

**Letztes Update**: Januar 2026
**Version**: 1.0 (Frontend MVP)
