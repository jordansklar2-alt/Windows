# Windows 10 Mobile Launcher

A realistic Windows 10 Mobile (Lumia) launcher built as a pure web app — no dependencies, no build step.

## Features

- **Lock screen** — big thin Segoe clock, date, notification list; swipe up (or click / press any key) to unlock
- **PIN sign-in** — Windows-style keypad with dots, error shake, demo PIN `1234`
- **Live tiles** — Start screen with small / medium / wide tiles that flip and slide: Weather (cycling conditions), Outlook Mail (unread badge + rotating previews), MSN News (rotating headlines), Photos (cycling shots), Calendar (real date)
- **Action Center** — pull down from the status bar: quick-action toggles (Wi-Fi, Bluetooth, airplane mode, rotation lock, brightness, location) that update the status bar icons, plus a notification list with "clear all"
- **Notification banners** — incoming mail slides a banner from the top every ~45 s
- **App list** — swipe-over alphabetical list with the accent-colored background and live search
- **Windows Phone keyboard** — QWERTY + `&123` symbol layouts, shift, word suggestions, backspace; works in every text field
- **Working apps** — Calculator, OneNote notes, Settings (12 accent colors applied live to the whole UI, device info, lock / restart / shut down), Weather with 5-day forecast
- **Lumia shell** — cyan phone frame, status bar (carrier, signal bars, 4G, Wi-Fi, Bluetooth, battery), back / Start / Search nav bar

## Run

Open `index.html` in any browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Full screen on mobile; centered in a Lumia frame on desktop.

## Structure

```
index.html      markup
css/style.css   Lumia UI styling
js/app.js       tiles, lock/PIN, action center, keyboard, apps
```
