# DJ Portfolio (Astro + microCMS)

Minimalist, ultra-lightweight DJ portfolio built with **Astro** and **microCMS**.

## Why it loads fast
- **Minimal HTML + inlined CSS**: Pure static HTML and inlined critical CSS (`build.inlineStylesheets: 'always'`).
- **No external fonts or heavy embeds**: Uses system fonts and clean direct links instead of heavy third-party audio player iframes.
- **No animations**: Instant state changes on hover/focus with zero animation libraries or layout shifts.
- **Scroll-preserving poster lightbox**: Uses the native HTML `<dialog>` element (~15 lines of inline JS, zero dependencies) so opening/closing a poster keeps your exact scroll position.
- **Automatic image optimization**: microCMS images are automatically requested as WebP via imgix parameters (`w`, `q`, `fm=webp`).

---

## microCMS Schema Setup (4 APIs)

Create the following APIs in your microCMS dashboard (or override endpoint IDs in `.env`):

### 1. `site` (Object / Single API)
| Field ID | Display Name | Type | Notes |
| --- | --- | --- | --- |
| `artistName` | Artist Name | Text (Required) | e.g. `Burizard` |
| `tagline` | Tagline | Text (Required) | e.g. `TOKYO — BASS / TECHNO / CLUB` |
| `aboutBio` | About Me Bio (EN) | TextArea | Short English self-introduction (default) |
| `aboutBioJa` | About Me Bio (JA) | TextArea | Optional Japanese self-introduction for EN/JA toggle |
| `genres` | Music Genres | Text or Select (Multiple) | Comma-separated (e.g. `BASS, TECHNO, CLUB`) or multi-select |
| `heroImage` | Hero Image | Image | Recommended 1600×900+ |
| `heroCtaText` | Hero CTA Label | Text | e.g. `LISTEN LATEST MIX` |
| `heroCtaUrl` | Hero CTA URL | Text | e.g. `#creatives` or Spotify URL |
| `bookingEmail` | Booking Email | Text | Optional footer contact |
| `instagramUrl` | Instagram URL | Text | Optional |
| `soundcloudUrl` | SoundCloud URL | Text | Optional |
| `spotifyUrl` | Spotify URL | Text | Optional |
| `youtubeUrl` | YouTube URL | Text | Optional |
| `xUrl` | X URL | Text | Optional |
| `raUrl` | Resident Advisor URL | Text | Optional |

### 2. `events` (List API)
| Field ID | Display Name | Type | Notes |
| --- | --- | --- | --- |
| `date` | EventDate | Date (Required, `dateFormat: true`) | Used to auto-filter & sort upcoming dates |
| `title` | Title | Text (Required) | e.g. `SUBTERRANEAN VOL. 14` |
| `location` | Location | Text (Required) | e.g. `WOMB — SHIBUYA, TOKYO` |
| `link` | Link | Text (Required) | Ticket or event info URL |
| `content` | Content | Rich Editor v2 | Optional in microCMS (not rendered on site) |
| `category` | Category | Relation (`categories`) | Optional in microCMS (not rendered on site) |

> **Ongoing Event Updates:** Only events with a `date` on or after today (JST) are displayed in the Upcoming Events section automatically. If your microCMS endpoint ID is different from `events`, set `MICROCMS_EVENTS_ENDPOINT` in `.env`. Just add new dates in microCMS and trigger a rebuild via Webhook!

### 3. `music` (List API)
| Field ID | Display Name | Type | Notes |
| --- | --- | --- | --- |
| `title` | Title | Text (Required) | Track/EP/Mix title |
| `image` | Image | Media (Required) | Square artwork |
| `category` | Category | Select (Single, Required) | Options: `Original`, `DJ MIX`, `SINGLE`, `COMPILATION` |
| `link` | Link | Text (Required) | Spotify/SoundCloud/Bandcamp URL |

### 4. `poster` (List API)
| Field ID | Display Name | Type | Notes |
| --- | --- | --- | --- |
| `title` | Title | Text (Required) | Event poster title |
| `image` | Image | Media (Required) | Vertical poster artwork |
| `eventLocation` | EventLocation | Text (Required) | Venue / location |
| `eventDate` | EventDate | Date (Required, `dateFormat: false`) | Event date/time |
| `link` | eventLink | Text | Optional external event URL |

---

## Local Development

1. Copy `.env.example` to `.env` and fill in your microCMS credentials:
   ```bash
   cp .env.example .env
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Build static production output:
   ```bash
   npm run build
   ```

## Auto-Rebuild on Event Updates
Connect your static host (**Cloudflare Pages**, **Vercel**, or **Netlify**) Build Hook URL to **microCMS -> API Settings -> Webhook** for the `news`/`events`, `music`, and `poster` APIs. Whenever you add or edit an ongoing event or creative in microCMS, the static site rebuilds automatically in seconds.
# djPortfolio
