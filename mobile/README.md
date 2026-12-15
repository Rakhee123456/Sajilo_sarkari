# Sajilo Sarkari Mobile (Expo SDK 58)

```bash
cd mobile
npm install
npm start
```

Scan QR code with Expo Go. Phone and laptop must be on same WiFi.
No tunnel / ngrok needed.

Server connection: edit `src/config.js`, change `192.168.1.10` to your laptop
WiFi IP (Windows: `ipconfig`). Server runs on port 5003. If server is offline,
app works with the bundled verified data.

Tabs: Home, Services, Queue, Offices, More. Nepali/English toggle, dark mode,
checklist progress saved on phone, queue report form.

Voice listen is in web app (browser speech). Mobile voice can be added later
with `expo-speech`; intentionally not included now to keep SDK 58 install
exactly matching the known-working Swasthya Line dependency set.

Fees and rules can change; verify with the official office before real use.
Data was last verified on 2026-12-15.
