
# Diaa AI — Web + Desktop Starter

A multilingual AI workspace with:
- Chat, coding help, analysis, email drafting and research modes
- OpenAI-compatible model provider (configurable endpoint/model)
- Optional Tavily web search for multi-source research
- File upload and text extraction (PDF, DOCX, XLSX, TXT, CSV, code files)
- Conversation history in the browser
- Electron desktop shell wrapping the local web app
- Arabic, English and German interface labels; the AI can respond in other languages too

## Requirements
- Python 3.10+
- Node.js 20+ (desktop shell only)
- An API key for an OpenAI-compatible provider. The app does not include or provide an API key.
- Optional Tavily API key for live web search.

## Quick start — Windows
1. Extract the ZIP.
2. Double-click `start_windows.bat`.
3. Open http://127.0.0.1:8765 in your browser.
4. Open Settings and enter your provider API key and model.

## Quick start — macOS/Linux
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install -r requirements.txt
uvicorn backend.main:app --host 127.0.0.1 --port 8765
```
Open http://127.0.0.1:8765.

## Desktop app
1. Start the backend using the Quick start instructions above and leave its terminal running.
2. In a second terminal:
```bash
cd desktop
npm install
npm start
```
To package installers, run `npm run dist`. The desktop shell connects to the local backend at `127.0.0.1:8765`.

## Configuration
Settings are stored locally in `data/settings.json` after saving in the app.
- `base_url`: OpenAI-compatible API base URL (default: https://api.openai.com/v1)
- `model`: model identifier available to your provider
- `api_key`: your secret key
- `tavily_api_key`: optional key for Tavily Search

Never share your API key or commit `data/settings.json`.
The backend binds to localhost only by default. Do not expose it publicly without authentication, HTTPS, rate limiting, and additional security hardening.

## Important boundaries
This is a functional starter application, not a hosted AI service. Intelligence, speed, context length, tool availability and cost depend on the model/provider and your API plan. Web research requires a configured search provider. Email writing drafts text; sending email is not enabled in this starter. Generated code is not executed automatically.


## Android phone installation (PWA)
The project is now mobile-responsive and installable on Android.
1. Run the backend on a computer or hosted server reachable from the phone.
2. Open the app URL in Chrome on Android.
3. Use Chrome menu → **Install app** (or **Add to Home screen**).
4. Launch Diaa AI from the home screen for a standalone app-like experience.

Note: the backend must remain running and reachable. `127.0.0.1` on a computer is not reachable from the phone; for phone use, host the backend on a secure server or use the computer's LAN IP on the same Wi-Fi and configure the server to listen on the LAN with suitable firewall/security controls. Do not expose it publicly without authentication and HTTPS.

This package provides an installable PWA, not a signed APK. A signed APK requires Android SDK/Gradle build tooling and app signing. The included web app is the mobile client; the API backend remains a separate service.


## Mobile-first deployment (Android)
This build is designed for phone use as an installable PWA. On Android Chrome, open the deployed HTTPS URL → browser menu → Install app / Add to Home screen. The UI runs standalone and adapts to phone screens.

## Render deployment
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
- Root directory: leave blank.
- Set Render environment variables: `APP_PASSWORD` (choose a strong private password), `SESSION_SECRET` (generate a long random secret), `OPENAI_API_KEY`, `AI_MODEL`, `AI_BASE_URL` (usually `https://api.openai.com/v1`), and optional `TAVILY_API_KEY`.
- Do not put secrets in GitHub or in frontend files. API keys are read server-side from environment variables.
- The free hosting tier may sleep when idle and cold-start on the next visit. Confirm current provider limits and pricing before relying on it.
