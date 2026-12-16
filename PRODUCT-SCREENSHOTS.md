# Product screenshots

The WebP files in `public/product/` show the actual ClipBoardSync 0.2 desktop WebView content and phone browser interface. They were captured from ClipBoardSync’s app server in Chromium with isolated state and sample data. The phone capture uses a mobile viewport. The QR and PIN shown in the pairing dialog were obscured before saving. The PC-to-PC capture shows the pairing form before connection with a reserved example address.

## Capture instructions

Use a fresh Windows test account or disposable VM. Run `python run_desktop.py` from the ClipBoardSync repository after installing its dependencies, or launch the current Windows build. Join a trusted private network with a test phone and, if available, a second test PC. Use 100% Windows display scaling or capture at 2× for sharpness. Set the app and phone to light mode for this set.

Seed the history with sample-only material. Use `https://example.com/trails/north-ridge`, “Meet at the north entrance at 9:15.”, “Pack the camera and a rain jacket.”, a sample image and a short document. Pin the meeting note. Leave account names, real hostnames, clipboard contents and device identifiers outside the captures. For the two pairing images, redact any real addresses and completely cover the QR and PIN at source resolution before export.

| Asset | Target pixels | Capture |
| --- | --- | --- |
| `desktop.webp` | 1800 × 1020 | Windows window content, All selected, sample history visible and Connect device in frame. Use a window around 900 × 510 CSS pixels at 2×. |
| `phone.webp` | 780 × 1540 | Paired browser at about 390 × 770 CSS pixels at 2×. Show Sharing on, the composer and the start of Shared clips. Crop out browser address bar and notifications. |
| `history.webp` | 1800 × 1020 | Press Ctrl+K, type `north` and capture the matching clips. |
| `quick-paste.webp` | 1120 × 760 | Press Ctrl+Shift+V and crop to the picker. Show several recent items and its search field. |
| `transfer.webp` | 700 × 744 | From the phone, upload a sample document. Capture the composer with its filename, progress bar and a percentage between 30% and 70%. Throttle upload via browser DevTools if the file finishes too quickly. |
| `pairing.webp` | 1280 × 1104 | Choose Connect device, then Phone. Crop to the dialog and clearly obscure the QR and PIN. Use a reserved address such as `192.0.2.10` in published examples. |
| `pc-pairing.webp` | 1280 × 1034 | Choose Connect device, then Another computer. Show either the real nearby picker or the address and code fields. Use an example address such as `192.0.2.20`, and omit any real PIN. |

Keep the same filenames and aspect ratios for drop-in replacements. Export as WebP at roughly 90% quality and aim for under 100 KB per asset. If dimensions change, update the matching width and height in the site’s Next.js Image component to reserve the right space before loading. `trail-map.webp` is the demo’s original sample attachment and can be replaced independently of the app captures.
