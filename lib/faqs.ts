import { ISSUES_URL } from "@/lib/site";

export const FAQS = [
  {
    q: "Which versions of Windows are supported?",
    a: "ClipBoardSync supports Windows 10 and 11. Its desktop window requires Microsoft Edge WebView2, which is included with Windows 11 and most up-to-date Windows 10 PCs.",
  },
  {
    q: "Does it need an internet connection?",
    a: "Download the app first. After that, sharing works offline when both devices can reach each other on the same local network.",
  },
  {
    q: "Do I need an app on my phone?",
    a: "No. Scan the QR code in the Windows app and open the link in your phone’s browser.",
  },
  {
    q: "Does the phone browser need to stay open?",
    a: "Keep the ClipBoardSync page open while sharing. A browser can suspend it when you switch apps or lock the phone. Reopen the page to reconnect and see recent shared items.",
  },
  {
    q: "Why do I have to tap Copy on my phone?",
    a: "The app serves the phone page over local HTTP. Browsers restrict clipboard access on those pages, so ClipBoardSync can show an incoming clip and offer Copy instead of writing to your phone’s clipboard in the background. If copying is blocked, you can select the text and use the browser’s copy command.",
  },
  {
    q: "Can I connect two Windows computers?",
    a: "Yes. Run ClipBoardSync on both, then choose Another computer under Connect device. Pick a nearby PC or enter its address and port, then enter the code from the other PC’s Phone tab.",
  },
  {
    q: "What are the file and folder limits?",
    a: "The single-file cap is 2 GB. Phone folder uploads are limited to 1 GB of input, and folders shared through the Windows app are limited to a 1 GB ZIP. On Windows, incoming files larger than 50 MB are skipped for automatic download by default. You can change that threshold in Settings.",
  },
  {
    q: "What’s the difference between installer and portable?",
    a: "The setup executable installs the app and offers shortcuts and optional startup with Windows. The portable ClipBoardSync.exe runs directly. Both can store settings and history on the PC. Available builds are listed in Downloads.",
  },
  {
    q: "What if Windows Firewall blocks my phone?",
    a: "Check that both devices are on the same private network. If Windows Firewall is blocking ClipBoardSync, allow the app on private networks and scan the app’s current QR code again. Guest Wi-Fi can block connections between devices.",
  },
  {
    q: "What if I see a Windows SmartScreen warning?",
    a: "Windows may show a reputation warning for a download from GitHub. Check that you downloaded from the official release and compare the SHA-256 checksum when available. If you cannot verify the file or you are on a managed PC, consult your administrator before running it.",
  },
  {
    q: "Can someone on my network read my clipboard traffic?",
    a: "The app requires pairing for phones and linked PCs. Local network traffic is unencrypted, so use ClipBoardSync only on trusted private networks.",
  },
  {
    q: "How do I report a bug or request a feature?",
    a: "Open an issue on GitHub. Include your app version, Windows version and what you were doing when it happened. Leave out clipboard contents, pairing codes and other private data.",
    url: ISSUES_URL,
  },
] as const;
