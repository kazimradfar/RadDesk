# RadDesk

**Download page: https://kazimradfar.github.io/RadDesk**

**Report radiology studies that arrive by email: from images to a signed PDF back at the clinic.**

RadDesk is a Windows program for radiologists who receive studies by email (DICOM, JPEG, PNG, ZIP, RAR,
7-Zip) and today write their reports in Word. It collects the studies, keeps a worklist of what still needs a
report, shows the images beside the report, fills in complete templates, signs and stamps the report as a PDF,
and helps send it back to the clinic, with or without connecting your email.

Everything stays on your own computer.

## ⬇ Download

**[Download the newest version](https://github.com/kazimradfar/RadDesk/releases/latest)**: under
**Assets**, click `RadDesk_Setup_v….exe` for Windows 10 and 11 (64-bit; no administrator password needed),
or the `…_Mac_AppleSilicon.dmg` / `…_Mac_Intel.dmg` for a Mac (macOS 13 or newer).

**Windows: also in the Microsoft Store** (no installer warnings, updated by the Store):
**[Get RadDesk from Microsoft](https://apps.microsoft.com/detail/9NM1CNT2C89G)**.

**Free for 30 days**, with every feature. Licence options and prices are shown in the program (Settings → Licence).

![The worklist](docs/images/worklist.png)

## What it does

- **Receives studies** from your Downloads folder (no email connection needed), straight from your mailbox
  (Gmail, Google Workspace, Yahoo, iCloud and others, with an app password), or from a folder. DICOM, pictures
  and archives (ZIP, RAR, 7-Zip, archives inside archives) are recognised by their content.
- **Clinics**: each clinic gets a name, a colour and its email addresses. The worklist shows where each study
  came from, filters by clinic, and sending back becomes one tap. A red warning appears before a report goes to
  the wrong clinic.
- **Image viewer**: window/level, pan, zoom, measure; axial, coronal and sagittal views for CT and MRI;
  right-click to enlarge a view; a slice bar and ▶ play for long series.
- **Reports**: 16 complete "Normal – …" templates (change only what is abnormal), your own templates and phrase
  shortcuts, right-to-left text, PDF preview.
- **Safety checks before signing**: patient on the report = patient in the images, left/right words against the
  images, empty sections, possible duplicates. A signed report is locked; corrections are dated addenda.
- **Sending back**: with a connected email, as a reply in the clinic's own email thread after a final check of
  patient, clinic and attachment. Without email: RadDesk opens the clinic's email in your browser, you press
  Reply and drag in the report.
- **Looks like Windows** (light or dark, like the taskbar), or White, Navy, Graphite, Teal, Forest, Plum; larger
  text on request.

![A study: images and report side by side](docs/images/study.png)

## Installing

1. [Download](https://github.com/kazimradfar/RadDesk/releases/latest) `RadDesk_Setup_v….exe`.
2. Double-click it.
3. **"Windows protected your PC"?** RadDesk is made by one independent developer and does not (yet) carry a
   paid commercial code signature, so Windows shows a blue warning the first time. It is expected and needs two
   clicks, once: **More info**, then **Run anyway**.

   ![The two clicks past the Windows warning (illustration)](docs/images/install_warning.png)

4. Read the licence agreement, choose **I accept the agreement**, then press **Next** a few times and
   **Install**. Start RadDesk from the Start menu.

**On a Mac**: open the `.dmg` and drag RadDesk onto Applications. The first time, the Mac does not open it
(RadDesk is not registered with Apple yet): press **Done**, then **System Settings → Privacy & Security →
Open Anyway**, again **Open Anyway**, and your Mac password. Once only. The manual (chapter 0) shows every step.
*Why?* Apple only vouches for apps whose maker pays a yearly fee and sends each version to Apple; RadDesk, made
by one independent developer, is not registered yet. The message does not mean anything wrong was found, and
RadDesk never uploads your studies or reports.

Only download RadDesk from this page (or a link the author sent you). Each version lists a SHA-256 checksum
you can compare with the downloaded file: in PowerShell, `Get-FileHash RadDesk_Setup_v….exe`.

**Updating**: download the newer installer and run it. Your studies, reports, settings and licence stay.

## User manual

- [Read the manual online](docs/USER_MANUAL.md)
- [Download the manual as a PDF](docs/RadDesk_User_Manual.pdf)
- Inside RadDesk: **Help** in the left column.

## Buying a licence and help

- In RadDesk: **Settings → Licence → Enter licence key…**. Under **Buy a licence**, RadDesk writes the
  request for you (with your computer's code) and opens it in your email or WhatsApp.
- Email: **radreport.contact@gmail.com**
- WhatsApp: **@KRadfar** ([wa.me/KRadfar](https://wa.me/KRadfar))
- Pay online, or in person to someone the author introduces. Your licence key arrives by email or WhatsApp;
  paste it under **Settings → Licence → Enter licence key…**.

## Important

RadDesk is a reporting tool, not a certified medical device, and it does not make diagnoses. The
radiologist is responsible for every report signed and sent with it. Please read the
[licence agreement and medical disclaimer](LICENSE.txt) before you install.

## Privacy

RadDesk has no server and sends nothing to its author. Studies, reports and settings stay on your computer;
reports go only where you send them. The two sample studies (a chest CT and a brain MRI) come with
the installer and are added only when you ask for them.

## Sample studies

To try RadDesk at once, the welcome window and the empty worklist offer two sample studies. They are real,
anonymised research scans from public collections, renamed SAMPLE; please do not try to identify the people who
took part:

- Chest CT: The Cancer Imaging Archive, LIDC-IDRI collection, licensed
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Armato SG III et al., doi:10.7937/K9/TCIA.2015.LO9QL9SX;
  Clark K et al., J Digit Imaging 2013, doi:10.1007/s10278-013-9622-7.
- Brain MRI: OpenNeuro, NIMH Healthy Research Volunteer Dataset (ds005752), [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
  Nugent AC et al., Sci Data 2022, doi:10.1038/s41597-022-01623-9.

The full credits and the changes made are in `CREDITS.txt` inside the package.

---

Copyright © 2026 Kazim Radfar. All rights reserved. RadDesk is commercial software; the source code is not
public. [Licence agreement and medical disclaimer](LICENSE.txt). Third-party components and their licences: [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
