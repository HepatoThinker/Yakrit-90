Mission Yakrit / Yakrit-90 — created by Dr Sidhanta Sahu, DM Gastroenterology, AIIMS Bhubaneswar.
© 2026 Dr Sidhanta Sahu. All rights reserved. See LICENSE.txt.

MISSION YAKRIT APPS: PUT THEM ON YOUR OWN WEB ADDRESS
(no Claude name anywhere; free; about 5 minutes; needs a computer)

What is in this folder
- index.html      start page: choose Health worker or Patient
- care.html       Yakrit-90 Care (CHO, doctor, district, training)
- mo-yakrit.html  Mo Yakrit (patient and family app, Odia first)
- sw.js, *.webmanifest, icon-*.png   files that make the apps installable and work offline
- manual.html     illustrated user guide (guide/ folder holds its pictures)
Keep all files together in one folder. Do not rename them.

STEP 1. Put the folder online (choose ONE way)

Way A: Netlify (easiest)
1. On a computer, open  app.netlify.com  and sign up free (Google sign-in is fine).
2. Go to  app.netlify.com/drop
3. Drag this whole folder onto the page. Wait about 30 seconds.
4. Netlify shows a web address like  random-name-123.netlify.app
5. Site configuration > Change site name > type  missionyakrit  (or any free name).
   Your address becomes  https://missionyakrit.netlify.app

Way B: GitHub Pages
1. Sign up free at github.com. Create a new PUBLIC repository named  missionyakrit
2. "Add file" > "Upload files" > drag all files from this folder > Commit.
3. Settings > Pages > Source: "Deploy from a branch" > main > / (root) > Save.
4. After 1 to 2 minutes your address is  https://<your-username>.github.io/missionyakrit/

STEP 2. Install it on a phone like an app
Android (Chrome):
1. Open your web address. Tap "Yakrit-90 Care" or "Mo Yakrit".
2. Tap the "Install app" button at the top, OR Chrome menu (three dots) > "Install app" / "Add to Home screen".
3. An icon appears on the home screen. It opens full screen, with no browser bar, and works without internet.
iPhone (Safari):
1. Open the address in Safari > Share button > "Add to Home Screen".

STEP 3. Make the QR code for your slide
Send the web address to Claude, and the QR code will be added to slide 8.
(Or make one yourself at any QR maker using the address.)

Optional later: a Play Store app
PWABuilder (pwabuilder.com) can turn the hosted address into an Android app package
for the Google Play Store. This needs a Google Play developer account.

IMPORTANT
All patients are fictional. Do not enter real patient data. Data stays only on the phone used.
Real use needs ethics approval, consent and secure government servers (DPDP Act, 2023).


STAGE 1 CHECKS (online demonstration version), tested 09-12-2026
- Pages: start page, Yakrit-90 Care, Mo Yakrit, user guide. No broken links.
- Labelled "DEMONSTRATION ONLY · Not a clinical service" on every page; hidden from search engines (noindex).
- Phone widths 320, 390 and 768 px: no sideways scrolling, no script errors.
- No outside requests: no fonts, trackers or analytics. Outside links open only when tapped
  (WhatsApp, SMS, eSanjeevani, iGOT Karmayogi, phone numbers).
- Offline: after one visit, all pages and guide pictures open without internet.
- Storage: entries stay in this browser only (keys yakrit90-demo-v3, moyakrit-v2). If the browser
  blocks storage, the apps still open with the demo data. "Reset demo data" is on the District screen.
- No central database. No real patient data is collected or uploaded.

CLINICAL ALIGNMENT UPDATE (10-12-2026)
- Priority levels URGENT, RED, AMBER, GREEN and "Assessment incomplete", with the reason shown for each patient.
- Provisional thresholds from the MoHFW NAFLD pathway; to be approved by the clinical governance group.
- Doctor decision possible with or without a scan; scan status and reason recorded; doctor override kept with the original category.
- Fictional demo doctors with name, degree, role, facility and registration number.
- Yakrit-90 = decision plus defined next step within 90 days; action completion and unresolved cases shown separately.
- eSanjeevani shown as specialist advice only; it does not measure liver stiffness.
- Yakrit card: next step first; works without a phone or QR code.
