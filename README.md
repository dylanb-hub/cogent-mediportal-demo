# MediPortal (demo)

A deliberately "legacy" pharmacy request portal, used by Cogent to demo moving a Blue Prism web automation to **Stubber + Virtual Worker**. It's a static site with no back end. Data lives in the browser's `localStorage`, so each Stubber virtual-worker session starts with a clean portal.

**All patient data is fictional. Never enter real patient information.**

## Demo login
Test credentials for this demo portal are in `data.js` (`MP_DATA.users`). For Stubber, store the password in a **generic credential**, never in the template.

## Screens and what they show the bot can handle
| Page | Highlights |
| --- | --- |
| `index.html` | Login + required policy checkbox, simulated delay, session expiry (20 min idle) with "expired" banner and redirect back |
| `home.html` | Tabs (`#tab-patients`, `#tab-requests`, `#tab-status`, `#tab-backoffice`) |
| `patients.html` | Search by ID/surname (slow lookup), results table, "not found → Register" (`#btn-register`) |
| `register.html` | Sections, date picker, dependent dropdown (scheme → plan loads after 600 ms), validation (ID must match DOB) |
| `requests.html` | Start a request by patient ID; list of requests |
| `request.html?patient=<id>` | Slow-loading grid, autocomplete (`.med-name` → `.ac-item`), strength list that depends on the medicine, add lines, file upload, custom confirm modal, out-of-stock rejection `[OOS-412]` |
| `success.html?ref=` | Reference `MR-xxxxxx` (`#reference`), PDF download (`#btn-download-pdf`) |
| `status.html?ref=` | Status check (status moves on with time: Submitted → Approved - Dispensing → Ready for collection) |
| `backoffice.html` | Everything captured in this session; reset |

Out-of-stock medicines (these trigger the exception path): Insulin Glargine, Semaglutide, Azithromycin.

Seeded patients: see `data.js` (for example Thabo Mokoena, `8503125012083`).

## Publish on GitHub Pages
1. Create a public repo `cogent-mediportal-demo` on GitHub and push these files to `main`.
2. In the repo, go to Settings → Pages → Source: *Deploy from a branch*, Branch: `main` / `(root)`.
3. The site is served at `https://<github-user-or-org>.github.io/cogent-mediportal-demo/`.

## Run locally
```bash
python3 -m http.server 8765
```
Then open http://localhost:8765.
