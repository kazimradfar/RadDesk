# RadDesk — User manual

RadDesk is made for radiologists who receive studies by email. It collects the images clinics send
you, keeps a list of the studies you still have to report, shows the images beside the report, lets
you write from complete templates, signs and stamps the report as a PDF, and helps you send it back
to the clinic, with or without connecting your email.

Everything stays on your own computer. Nothing is uploaded anywhere.

**Contents**

0. Installing RadDesk
1. Start in five minutes
2. The first start
3. The screen at a glance
4. Clinics: the key to easy sending
5. Receiving studies
6. The worklist
7. Viewing images
8. The patient's details
9. Writing the report
10. Checking and signing
11. Sending the report back
12. Settings and appearance
13. Licence and buying
14. Your data and backups
15. Keyboard shortcuts
16. Questions and answers
17. Contact us

---

## 0. Installing RadDesk

### What your computer needs

| | Minimum | Recommended |
|---|---|---|
| Windows | Windows 10, 64-bit | Windows 10 or 11, 64-bit |
| or Mac | macOS 13 Ventura, 8 GB | macOS 14 or newer, Apple M1 or later |
| Processor | any 64-bit dual-core (for example Intel Core i3) | 4 cores or more (Intel Core i5/i7, AMD Ryzen 5/7) |
| Memory (RAM) | 4 GB | 8 GB, or 16 GB for the fastest opening of large CT/MRI studies |
| Disk space | 1 GB for RadDesk, plus room for the studies you receive | 10 GB free (studies, signed reports, and up to 4 GB of prepared studies) |
| Screen | 1280 × 720 | 1920 × 1080 |
| Internet | only to receive by email and to send reports | |

RadDesk adapts itself to the computer: the more processor cores and free memory, the faster large studies
open. On a computer with **4 or 8 GB of memory**, close the programs you are not using (extra browser tabs,
other large programs) for the fastest work: see chapter 7.

### The easiest way on Windows: the Microsoft Store

Open **https://apps.microsoft.com/detail/9NM1CNT2C89G** (or search **RadDesk** in the Microsoft Store app) and
click **Get**. RadDesk installs without any warning, appears in the Start menu, and the Store keeps it up to date
by itself. If your computer has no Microsoft Store, or you prefer the setup file, use the steps below.

Good to know about the Store version:
- It keeps its studies and reports in your user folder (`C:\Users\<your name>\RadDesk`), so uninstalling never
  removes them.
- It does not show the "Update available" button: the Store brings each new version itself.
- The downloaded version and the Store version keep separate data. Use one of them on a computer, not both;
  if you change from one to the other, enter your licence key again (Settings → Licence).

### With the setup file (Windows) or on a Mac

1. **Download** `RadDesk_Setup_v….exe` from the RadDesk download page,
   **https://github.com/kazimradfar/RadDesk/releases/latest** (always the newest version).
2. **Double-click** the file you downloaded.
3. **Windows shows a blue warning: "Windows protected your PC".** This is normal for RadDesk. Windows
   shows it for programs from small independent developers that have not paid for a commercial digital
   signature. It does not mean anything is wrong with the program. You need two clicks, only once:
   1. click **More info**,
   2. click **Run anyway**.

![The two clicks past the Windows warning (illustration)](images/install_warning.png)

4. The installer opens and first shows the **licence agreement**: read it, choose **I accept the agreement**
   and press **Next**. Press **Next** a few times more and **Install**. No administrator password is needed;
   RadDesk installs for your own Windows account. Tick **Create a desktop icon** if you like.
5. Start RadDesk from the Start menu or the desktop icon. The welcome window appears (chapter 2).

### Installing on a Mac

1. **Which download?** Apple menu  → **About This Mac**. If it says **Chip: Apple M1, M2, M3 or M4**, download
   `RadDesk_v…_Mac_AppleSilicon.dmg`. If it says **Processor: Intel**, download `RadDesk_v…_Mac_Intel.dmg`.
2. **Double-click** the downloaded file and **drag RadDesk onto the Applications folder** in the window that opens.
3. **Open RadDesk** from Applications (or Launchpad). The Mac says it cannot check RadDesk and does not open
   it. This is normal: RadDesk is not (yet) registered with Apple. Press **Done** (not "Move to Bin").
4. Open **System Settings → Privacy & Security**, scroll down to **Security**, and press **Open Anyway** next to
   "RadDesk was blocked". Press **Open Anyway** again and type your Mac password.
   **You do this once**; after that RadDesk opens like any other app. A newer version downloaded later asks once
   more.

   **Why does the Mac ask this?** Apple only vouches for an app when its maker pays Apple a yearly fee and sends
   every version to Apple for checking. RadDesk is made by one independent developer and is not registered
   with Apple yet, so the Mac cannot confirm who made it and leaves the choice to you. The message does not mean
   anything wrong was found. RadDesk works only on your computer and never uploads your studies or reports.
   Download it only from the RadDesk download page; each version lists a fingerprint (SHA-256) you can compare.

5. When RadDesk first looks at your Downloads folder, the Mac asks whether RadDesk may access files in your
   Downloads folder: press **Allow**. Without it, downloaded studies cannot appear by themselves.

**Using RadDesk on a Mac**

- **Keys:** press **⌘ (Command)** wherever this manual says **Ctrl**: ⌘N next study, ⌘⇧S sign, ⌘P preview.
  On a MacBook keyboard, hold **fn** for the F keys: fn+F7 check, fn+F5 check email.
- **Right-click:** click with **two fingers** on the trackpad, or hold **Control** and click.
- **Updating:** open the newer `.dmg`, drag RadDesk onto Applications and choose **Replace**. The Mac asks
  **Open Anyway** once more for the new version. Your studies, reports, settings and licence stay.
- **Removing:** drag RadDesk from Applications to the Bin. Your studies and reports stay on the Mac.
- **Your data** is kept in your home folder → Library → Application Support → RadReport (the folder keeps the
  program's earlier name, so nothing is lost when you update).


**Only download RadDesk from the official download page**, github.com/kazimradfar/RadDesk
(or a link the author sent you). Each version on
that page lists a "SHA-256" checksum; people who want to can compare it with the downloaded file
(in PowerShell: `Get-FileHash RadDesk_Setup_v….exe`).

**Updating**: download the newer installer and run it. Your studies, reports, settings and licence stay as
they are.

---

## 1. Start in five minutes

1. **Open RadDesk.** The welcome window asks for your name and licence number (they appear on every
   signed report) and how studies reach you. Choose **From my Downloads folder** if you are not sure:
   nothing else to set up.
2. **Add your clinics.** Click **Clinics** in the left column, then **Add clinic**: type the clinic's
   name and the email address it sends studies from. Do this once for every clinic. This is what makes
   sending reports back quick and safe (chapter 4).
3. **Receive a study.** Download a study from the clinic's email as you do today, or let RadDesk
   fetch it if you connected your email. It appears in the **worklist** in **bold**.
4. **Open it** with a double-click. The images are on the left, the report on the right.
5. **Choose a template** with **Ctrl+T**, for example *Normal – CT chest*. Change only what is abnormal.
6. **Sign** with **Sign** (or **Ctrl+Shift+S**). The signed PDF, with your signature and stamp, is saved.
7. **Send** with **Send to clinic…**: RadDesk opens the clinic's email (or sends it for you if your
   email is connected). Check the patient and the clinic, and send.

That is the whole daily routine: **open → template → sign → send**, then **Ctrl+N** for the next study.

**Want to try it first?** Leave **Add two sample studies** ticked at the end of the welcome window, or press
**Try RadDesk with two sample studies** on the empty worklist. A chest CT and a brain MRI, which come with
RadDesk (no internet needed), arrive in the worklist with a grey **Sample** label: open one, write a practice report, sign it, look at the PDF. When
you are done, right-click → **Remove from worklist…**. They stay available: click **Sample studies** in the left column
(or the button at the top of **Help**) and choose **Chest CT** or **Brain MRI**: it opens at once, whenever you want.

---

## 2. The first start

First, RadDesk shows the **licence agreement and medical disclaimer** once, with its most important
points at the top. Tick **I have read and accept the licence agreement** and press **Accept** (Decline closes
RadDesk). You can read it again any time: **Settings → Licence → About RadDesk → Licence agreement**.

In short: RadDesk is a reporting tool, not a certified medical device, and it does not diagnose. You are
responsible for every report you sign and send. Patient data stays on your computer, and backing it up is up
to you.

Then the welcome window opens. It takes about two minutes.

1. **Welcome**: the prices are shown here. Every feature is free for 30 days.
2. **Your profile**: your name, specialty, licence or registration number and practice name. Name and
   licence number are needed before you can sign. A **signature** picture is optional: add it now or later
   (a scan or phone photo; a PNG with a transparent background looks best). For the **stamp**, RadDesk
   makes one for you from your name, specialty and registration number, unless you add a picture of your
   own (chapter 12).
3. **How studies reach you**: three choices. You can change this later in **Settings → Receiving studies**.

![How studies reach you](images/first_start.png)

| Choice | Best for | What you do |
|---|---|---|
| **From my Downloads folder** (no email setup needed) | Doctors who do not want to connect their email | Keep using Gmail as today. Download the study; it appears in RadDesk by itself. |
| **Connect my email** (best option: fully automatic) | Everyone who can: studies arrive and reports go back by themselves | Create an *app password* once. RadDesk fetches new studies and sends reports back for you. |
| **From a separate folder** | Shared computers, special setups | Save attachments into *Documents\RadReport Inbox* yourself. |

4. **Ready**: a short summary of the daily routine. The tick box **Add two sample studies to try RadDesk now**
   (on by default) adds a chest CT and a brain MRI, which come with RadDesk, as soon as the main window opens,
   so you can try everything at once. Untick it if you prefer to start with your own studies.

---

## 3. The screen at a glance

![The worklist](images/worklist.png)

- **Left column**: **Worklist** (your studies), **Clinics**, **Statements** (what each clinic owes you), **Templates**, **Sample studies** (a CT and an MRI
  to practise on, any time), **Settings**, **Help** (this manual), **Contact us** (the author helps) and **About**. The left column hides while a study is open, so the images have more room.
- **Top bar**: your name and the **trial / licence** button (click it to buy or enter a licence key).
- **The window title** shows the patient of the open study, so you always see whose study you are reporting.
- **Colours**: by default RadDesk looks like Windows (light or dark, like your taskbar; on a Mac, like the Mac). You can choose
  other colours in **Settings → Report design → App colours**. The image area is always dark, for reading.

---

## 4. Clinics: the key to easy sending

A **clinic** in RadDesk is a name, a colour, the email address(es) that clinic sends studies from, and the
**name in its images** (the "Institution name" written into its DICOM files).
Adding your clinics takes a minute each and pays off every day:

- **The worklist shows the clinic's name and colour** instead of an email address, so you see at a
  glance where each study came from.
- **"All clinics" filter**: show only one clinic's studies, for example when a clinic calls about its patients.
- **Sending back becomes one tap**, in both ways of working:
  - *Email connected*: the **Send** window has a button for each clinic. One tap fills in the right address.
  - *Email not connected*: RadDesk opens the clinic's own email in your browser, and you just press
    **Reply** (chapter 11).
- **Wrong-clinic warning**: if a report is about to go to a *different* clinic than the one the study came
  from, RadDesk shows a red **WRONG CLINIC?** warning before anything is sent.
- **Clinic addresses are trusted for receiving**: when your email is connected, studies from these addresses
  are imported automatically.

![Clinics](images/clinics.png)

### Adding a clinic

1. Click **Clinics** in the left column.
2. Press **Add clinic**.
3. Type the **clinic name**, for example *Sultani Radiology*.
4. Pick a **colour**.
5. Type its **email addresses**, one per line:
   - a full address, such as `reception@sultaniradiology.example`, or
   - `@sultaniradiology.example` for **everyone** at that clinic.
6. **Name in the images** (optional): the name the clinic's scanners write into the images, for example
   `SULTANI RADIOLOGY`. You rarely type it yourself: RadDesk fills it in (see below).
7. Press **Save clinic**. A clinic needs an email address **or** a name in the images.

Each address can belong to one clinic only. A full address wins over an `@clinic.com` entry, so you can
put one person of a large hospital in a clinic of its own.

### Faster: from the worklist

- **Right-click a study → Name this clinic…** takes the sender's address for you. Type a name and save.
- Studies that did **not** come by email (Downloads or a folder) have no sender, so the **From** column
  says **Choose clinic…** in grey. **Click it** and pick the clinic (or right-click → **Set clinic**). The
  clinic's name is then printed on the report, the report goes back to the right clinic, and the
  wrong-clinic warning protects it too.

### Downloaded studies find their clinic by themselves

A downloaded file does not say who emailed it, but CT, MRI and X-ray images usually carry the name of the
centre that made them. The **first time** you choose the clinic for a downloaded study, RadDesk remembers that
name (the status bar says so, and you see it under **Name in the images**). From then on, every downloaded
study with that name gets the clinic **by itself**: its colour in the worklist and its name on the report.
Hover over the clinic in the worklist to see "Recognised from the images".

- Pictures (JPEG/PNG) carry no such name: choose their clinic with **Choose clinic…**.
- A name belongs to one clinic only. If a study's images come from places that belong to different clinics,
  RadDesk does not guess: you choose.
- Your own choice always comes first, then the email address. The name in the images is used only for
  studies that did not come by email: in an email it says where the images were made, not who sent them.

---

### Monthly statements: what each clinic owes you

Clinics pay you per report. **Statements** in the left column counts, for any month, the reports you signed
for each clinic, by study type, and works out the amount with your own prices.

![Clinic statements](images/statements.png)

1. Choose the **month** at the top, and type your **currency** once (for example AFN or USD).
2. Select a clinic and press **Prices…**: your price for each study type (CT, MR, CR…), and one for
   **Any other type**. Each clinic can have its own prices.
3. When a clinic pays, press **Payment received…** and type the amount. The list shows what is **still to pay**.
4. **Preview statement…** shows the statement for that clinic first: totals by study type, then every report
   (date, report number, patient, study, price). Check it, then in the preview:
   - **Send to clinic…**: the clinic's address, a subject and a short message are filled in; change them if you
     like and press **Send**. RadDesk asks once more (clinic, address, file) before anything leaves. Without an
     email connection, **Write the email** opens a new email in your own mailbox: drag the statement into it.
   - **Save…**: keep a copy wherever you like, to print or send another way.

A report counts in the month you **first signed** it (an addendum is a correction, not a new report). Reports
without a clinic are listed as **No clinic**: give them their clinic in the worklist so nothing is missed.

---

## 5. Receiving studies

### From the Downloads folder (no email connection)

Choose **Take studies from Downloads** in **Settings → Receiving studies** (or on the first start).

- Keep using your email as today. When you **download** a study (ZIP, RAR, 7-Zip, DICOM, pictures or a
  folder), it appears in the worklist by itself, with a notification.
- RadDesk only looks at downloads made **after** you turned this on, and only at files that can be
  studies. Your own documents, photos and installers are left alone, and so are programs and app packages that
  come as ZIP files (a Store package, a portable program, a Word file), even when they hold sample images. A
  study disc (CD/DVD export with a DICOMDIR) still arrives, also when it carries a viewer program.
- A download with **DICOM** images is added at once.
- A download with **only pictures** (JPEG/PNG) could be your own photo, so it is not added by itself. A bar
  above the worklist says so: press **Review**. If you know the clinic, choose it under **Clinic for the
  studies you add**, then press **Add to worklist** or **Not a study** (select several rows to decide them
  together). The window **closes by itself** when every download is decided.
- Downloads have no sender: in the worklist, click **Choose clinic…** to say which clinic a study came from.
- Nothing in Downloads is ever moved, renamed or deleted.

### By connecting your email (best option: fully automatic)

**Settings → Receiving studies → Connect email…**

Studies arrive by themselves and signed reports go back to the clinic with one click, so this is the fastest way
to work. **Need help setting it up? The author is happy to help: Contact us** in the left column (chapter 17).

1. Type your email address. RadDesk finds the server settings itself (Gmail, Google Workspace,
   Yahoo, iCloud, Zoho, Yandex, AOL, GMX, Mail.ru and many others).
2. Follow the short steps shown for your provider to create an **app password**. For Gmail: open the
   app password page, type "RadDesk", press Create and copy the 16-letter password. Your normal password
   is never used. The app password is kept in the Windows Credential Manager (on a Mac: the Keychain), never in RadDesk's files.
3. Press **Connect**. RadDesk checks receiving and sending, then saves. If something is wrong, it says
   what, in plain words.

Only emails from your **clinics** (chapter 4) and approved senders are imported. RadDesk only *reads*
your mailbox: it never deletes, moves or marks emails as read. It checks every few minutes; **F5** checks now.

**Outlook, Hotmail and Live addresses** cannot be connected yet (Microsoft no longer allows programs to sign
in with a password). Use the Downloads folder instead; it works with every email service.

### From a folder, or one study by hand

- **Settings → Receiving studies → Use another folder…** watches a folder of your choice.
- The **Import…** button above the worklist adds one file or folder (for example from a USB stick or CD).

### What happens on import

- Each email, download, file or folder becomes **one study** in the worklist.
- DICOM, JPEG and PNG are recognised by their content, also inside **ZIP, RAR and 7-Zip** files, in
  sub-folders and in archives inside archives. RAR and 7-Zip use the unpacking built into Windows 11.
- RadDesk tells you when an archive cannot be used, and why: **password-protected**, **one part of a split
  archive** (`study.part1.rar`, `part2`…: put all parts together, open the first with WinRAR and import the
  folder), or **does not end properly** (part of the file is missing: ask the clinic to send it again).
- **Received files are never changed or deleted.** They are stored read-only.
- **Possible duplicate**: if some or all images were received before, the study is marked and the warning says
  which earlier study has the same images. Nothing is merged or deleted by itself; you decide. To clear a
  duplicate away: right-click → **Remove duplicate…** (chapter 6).
- **Urgent**: words like "urgent" or "stat" in the email mark the study urgent. Add words in your language in
  **Settings → Receiving studies → Mailbox details (advanced)…**.
- Files RadDesk could not use are listed in **Settings → Receiving studies → Files that were not imported…**.

---

## 6. The worklist

- By default it shows the studies **to report**, newest first. **Signed**, **Sent** and **All** show the others.
- **Search** by patient name or ID. **All clinics** shows one clinic's studies only.
- Studies you have **not opened yet** are **bold** with a blue dot, like unread email.
- **Status**: New, Draft, Signed, Sent. **Alerts**: urgent, possible duplicate, check warning.
- **Double-click** (or **Enter**) opens a study. **Ctrl+N** opens the next study to report.
- **From** shows the clinic (with its colour) or the email sender. For studies from Downloads or a folder it
  says **Choose clinic…**: click it to pick the clinic.
- **Right-click** a study: name its clinic, set its clinic, or remove it from the worklist.

### Removing a study from the worklist

A duplicate, a study sent to you by mistake, or one you will not report: **right-click → Remove from
worklist…** (for a possible duplicate: **Remove duplicate…**) and confirm.

- The study leaves the worklist, but **nothing is deleted**: its images and any draft are kept.
- **Removed** (next to To report, Signed, Sent, All) lists the removed studies. **Right-click → Restore to
  worklist** brings one back.
- A **signed** report cannot be removed: it is a medical record. It already leaves *To report* once signed.
- Every removal and restore is written in the audit log.

---

## 7. Viewing images

![A study: images on the left, report on the right](images/study.png)

**Opening is quick.** While a study waits in the worklist, RadDesk prepares its images in the background, so a
double-click opens even a 600-image CT in about a second. A study opened before it was prepared (for example right
after it arrived) shows the patient and the report at once, with "Opening … images" in the image area while the
images load: you can start writing straight away.

**For the best speed on a computer with 4 or 8 GB of memory**, close the programs you are not using (extra
browser tabs, other large programs). RadDesk looks at the memory that is free: with more free memory it uses
more processor cores to open large studies and prepares the waiting studies sooner. With 16 GB there is usually
no need to close anything.

**Tools** (top of the image area): **W/L** (brightness and contrast: drag left/right and up/down),
**Pan**, **Zoom**, **Measure** (distance in mm) and **Reset**.

**Moving through the slices**

- A CT or MRI opens at the **top** of the scan (the first slice), as in most PACS.
- **Mouse wheel** or **arrow keys**: next slice, towards the feet (wheel down), or previous slice, towards the head (wheel up).
- **Slice bar** under each image: drag it to move through hundreds of slices at once.
- **▶ Play** under each image runs through the whole series and starts again; **Space** plays or pauses.

**CT and MRI in three views**

- Axial CT and MRI series open in **3 views**: as acquired (axial) on the left, **coronal** and **sagittal**
  on the right. Coloured lines show where the views cut each other.
- **Double-click** a point to show it in all three views.
- **Right-click a view → Enlarge Coronal** (or Sagittal, Axial): that view fills the space of all three.
  **Back to 3 views** (toolbar), right-click again, or **Esc** returns.
- **1 view / 3 views** switches between one large image and the three views.

![An enlarged coronal view](images/enlarged_view.png)

**Other**

- Studies with several series: choose them in the list at the top right ("CT · Series 1 · 121 images").
- Pictures from one folder (for example a CT saved as one JPEG per slice) open as one stack you can scroll.
- The **divider** between images and report can be dragged. RadDesk remembers where you left it.
- **Esc** returns to the worklist; **Next study** opens the next one to report.

---

## 8. The patient's details

The patient's **name and ID** are always shown above the images, and in the window title.

- **DICOM** studies take the details from the images.
- **Pictures (JPEG/PNG)** carry no patient details. RadDesk suggests a name from the email and file names.
  **Edit details…** lets you type the name, ID, birth date, sex, study date, examination and body part, as
  often as you like. Nothing is mandatory; only a report **without a patient name** cannot be signed.
- **Correcting a DICOM study** (something typed wrongly at the scanner): **Edit details…** shows what the images
  say beside each change. The received images are never changed. A corrected name or ID is confirmed once more
  at signing.
- **Several patients in one email**: **Split by patient…** makes one study per patient. Nothing is lost.

---

## 9. Writing the report

The report is on the right: **clinical information** (optional), **findings** and **impression**.

- **Templates (Ctrl+T)**: templates for this study's modality and body part come first. The 16 built-in
  **"Normal – …"** templates are complete normal reports (chest X-ray, ultrasound abdomen, kidneys, pelvis,
  thyroid, breast, mammography, CT head, sinuses, chest, abdomen-pelvis, MRI brain, lumbar spine, knee, and
  more). Change only what is abnormal and sign.
- **Your own templates**: **Templates** in the left column. Add, edit, delete, export and import. In your own
  templates, `[[like this]]` marks something to fill in: signing waits until it is replaced.
- **Phrase shortcuts**: type a short word and press Space or Tab to insert a whole sentence
  (**Settings → Report design → Phrase shortcuts…**).
- **Right to left**: tick the box for Persian, Arabic or other right-to-left report text. The lines then start at
  the right, and the template list shows the Farsi templates first.
- The draft **saves automatically** while you type.
- **Preview** (**Ctrl+P**) shows the PDF inside RadDesk, marked "DRAFT – NOT SIGNED".

### The patient's other studies

When RadDesk already has another study of the same patient, a blue line appears above the report:
**"This patient has 2 other studies in RadDesk: show and compare…"**. Click it to see each earlier (or later)
study with its date, type and report. **Add comparison line to my findings** writes, for example,
*"Comparison: CT Chest of 2026-03-12."* at the top of your findings.

RadDesk counts a study as the same patient only when the **patient ID** is the same, or, when an ID is missing,
when **name and birth date** are both the same. A name alone is never enough. The window shows the name and ID
of each study, so you can see for yourself.

### Reports in Farsi

- **16 Farsi templates** ("عادی – …"), the same normal reports as the English ones, in Iranian Farsi wording:
  tick **Right to left** and choose one from the template list (Ctrl+T), for example **عادی – سونوگرافی شکم**.
- **The whole PDF page is in Farsi** when the report is right to left: headings (یافته‌ها، نتیجه‌گیری), labels
  (بیمار، شناسه، تاریخ انجام), the signature lines and the page numbers. Dates are on the Iranian calendar in
  Persian digits (2026-12-04 is printed **۱۴۰۵/۰۹/۱۳**). Patient names, IDs and the report number are printed
  exactly as received.
- The **left/right check** reads Farsi too: **چپ** and **راست** are compared with the side in the DICOM images.

## 10. Checking and signing

**Check (F7)** lists everything before signing:

- **Please fix before signing**: for example an empty impression, a template mark `[[…]]` left in the
  text, a patient name missing, or a report header that does not match the images.
- **Still to confirm**: things you only need to look at, such as a possible duplicate, the patient name and
  ID of pictures, or a left/right word (English or Farsi: چپ، راست) that does not match the side recorded in
  the DICOM images.

**Sign (Ctrl+Shift+S)** shows the patient one last time. After signing:

- The PDF is saved and **cannot be changed**. It is a compact page: your practice at the top, the patient
  and study in two lines, the report, and at the bottom right your signature with the **stamp printed over
  it**, your name, registration number and the time of signing.

![A signed report: compact page, the stamp printed over the signature](images/report_page.png)
- The report is **locked**. To correct it, use **Add addendum…**: the addendum is dated, signed and added
  below the original in a **new PDF version** (v2, v3…). Earlier versions are kept.
- **Open PDF** opens the newest version.

### Critical findings

When a report contains something the clinic must hear about at once (for example a tension pneumothorax),
tick **Critical finding** next to the Impression heading before signing. Then:

- The PDF shows **CRITICAL FINDING** in red above the impression.
- Right after signing, RadDesk asks **how and to whom you told the clinic** (phone call, WhatsApp, email, in
  person). Tell the clinic, then press **Record now**. If you need a moment, press **Later**.
- Until you have recorded it, the worklist shows a red **Critical: tell clinic** mark on the study; afterwards
  **Critical: clinic told**. The button **Clinic told…** on the study adds another record at any time.
- The records cannot be changed or deleted, and they are part of the audit log: proof that you passed the
  finding on.

### The QR code: proof that a report is genuine

Every signed report (and every addendum version) carries a **QR code** next to your signature. Anyone with
the report, the clinic, the patient or another doctor, can scan it with a phone camera. A page on the RadDesk
website then shows whether the report is **genuine**, with the report number, patient, study, date, your
name and your **doctor's code**:

- If someone changes the patient, the date or the doctor on a copy, the page says **NOT GENUINE**.
- If someone copies your QR code onto a different report, the page shows the *original* patient and study, so
  the difference is visible.
- Your **doctor's code** (for example `7F3A-91C2-0B4E-D85A`) is printed under the QR code and shown in
  **Settings → My profile & stamp**. It belongs to your RadDesk only. Tell your clinics your code once, so
  they know your reports.
- The check runs in the phone's browser. Nothing about the patient is sent anywhere.

You can switch the QR code off in **Settings → My profile & stamp**.

---

## 11. Sending the report back

Press **Send to clinic…** (**Ctrl+Shift+E**). What happens depends on whether your email is connected.
In both cases nothing is sent without your final check of the **patient**, the **clinic** and the **attachment**.

### A. Your email is connected: RadDesk sends it

![Sending with a connected email](images/send_email.png)

1. The window shows the **patient** in large letters and **To clinic: …** in the clinic's colour.
2. **To**: for a study that came by email, the clinic's address is already there (the reply goes into the same
   email conversation). Otherwise tap the **clinic button** under the address: one tap fills in the right
   address. Recent addresses are offered too.
3. Check the **attachment** (press **View** to see the exact PDF).
4. Red warnings appear if the address is not the one the images came from, belongs to a **different clinic**,
   or already received this version.
5. Tick **"I checked the patient, the recipient and the attachment"** and press **Send** (or **Ctrl+Enter**).

RadDesk sends only the PDF you signed. If the file was changed on disk, it refuses.
**Reply from my mailbox instead…** switches to way B.

### B. Your email is not connected: you send it from your own mailbox

![Sending the report yourself](images/send_yourself.png)

1. The first time, RadDesk asks **where you read your email**: your address, Gmail / Yahoo / Outlook, the
   browser you use (Chrome, Edge…), and for Gmail **which account** if you have several (**Check it** opens
   that inbox so you can see it is the right one). This is asked once; change it in
   **Settings → Receiving studies → Where I read my email…**.
2. Press **Open the clinic's email**. Your mailbox opens in your browser, already showing the email the study
   came in (Gmail finds it by the attachment's name). RadDesk's main window steps aside, so only your browser
   and the small report window are on the screen.
3. In your mailbox, press **Reply**.
4. **Drag the report** from the small window into your reply. The file is named after the patient, for example
   `Hekmatullah - ID 01 - CT CHEST - RR-000005.pdf`, so you can see that it is the right one.
5. Press **Send** in your mailbox.
6. Back in RadDesk: tick **"I attached this report to my reply and sent it"** and press **Mark as sent**.
   RadDesk comes back, and the study moves to **Sent**.

Also in this window: **Save a copy…**, **Open folder** and **Copy file**, for any other way of sending.
For Outlook.com and other mailboxes, the attachment's name is copied: paste it into your mailbox's search box.

**Why clinics matter here**: with the clinic named, the window says **Reply to Sultani Radiology** in the clinic's
colour, so you always know where the report must go, even for studies that came from Downloads.

---

## 12. Settings and appearance

Click **Settings** in the left column. Each page shows how things are now, with buttons to change them.

![Settings](images/settings_design.png)

- **My profile & stamp**: name, specialty, licence number, practice name, logo, signature and stamp.
  - **Stamp on reports**: **Made by RadDesk** (a rectangular blue ink stamp with your name, specialty and
    registration number; it changes by itself when you change them), **My stamp image** (a scan or photo of
    your own stamp) or **No stamp**. The preview shows the stamp your reports will get.
  - The **signature** is optional. **Remove** takes a signature or stamp picture away again.
  - When you have both, the stamp is printed over the right half of your signature, like ink on paper.

![My profile: the stamp RadDesk makes](images/profile_stamp.png)
- **Report design**: how the report PDF looks (**Modern**, **Classic** or **Compact**, and a colour), paper size
  and text direction. Signed reports keep the design they were signed with.
  - **How RadDesk looks**: **App font** (Inter or Windows), **Text size** (Normal, Large, Larger), and
    **App colours**: **Windows** (like your taskbar, the default; called **Mac** on a Mac), **White**, **Navy**, **Graphite**, **Teal**,
    **Forest** or **Plum**. Changes apply at once.
  - **Templates** and **Phrase shortcuts**.
- **Receiving studies**: Downloads, email or folder; where you read your email; files that were not imported;
  mailbox details.
- **Clinics**: manage your clinics (chapter 4).
- **Licence**: trial, licence key, user manual and About.

![Receiving studies](images/settings_receiving.png)

---

## 13. Licence and buying

Every feature is free for **30 days**. Then:

- **Yearly**: $5 per month, billed once a year ($60).
- **Lifetime**: $100 once, on one computer.

![Licence](images/licence.png)

To buy, click the **trial** button at the top (or **About → Buy a licence…**):

1. Choose **Yearly** or **Lifetime** and check the **name on the licence**.
2. Press **Email the author** (a written email opens, with your machine code) or **WhatsApp** (a chat opens;
   the message is copied, paste it with Ctrl+V).
3. Payment is online, or in person to someone the author introduces. The author replies with the details and
   then sends your **licence key**.
4. Paste the key into the same window and press **Install licence key**.

The licence works on the computer whose **machine code** is shown. When the trial ends, you can still open
studies and view, open and send signed reports; writing and signing new reports needs a licence.

---

## 14. Your data and backups

Everything stays on your computer, in `%APPDATA%\RadReport` (on a Mac: your home folder → Library →
Application Support → RadReport; both keep the program's earlier name). RadDesk from the Microsoft Store keeps it
in your user folder instead (`C:\Users\<your name>\RadDesk`), so it is not removed if you uninstall the app.
The Store version and the downloaded version each keep their own data.

- `radreport.db`: worklist, reports and history
- `store\`: received images (read-only)
- `reports\`: signed PDFs, by year and month
- `logs\audit.jsonl`: a tamper-evident record of opening, signing and sending (no patient names)
- `profile\report-key.pem`: your **report key**, which signs the QR code on your reports (keep it private;
  your backup keeps it, so your doctor's code stays the same on a new computer)
- `prepared\`: studies made ready to open quickly (at most 4 GB; the oldest go first; safe to delete,
  RadDesk prepares them again)

**Back this folder up regularly**, for example every week to an external drive.

---

## 15. Keyboard shortcuts

On a Mac, press **⌘ (Command)** instead of **Ctrl**; on a MacBook, hold **fn** for the F keys.

| Key | Action |
|---|---|
| Ctrl+N | Next study to report |
| Enter | Open the selected study |
| Esc | Back to 3 views; again: back to the worklist |
| Mouse wheel, arrow keys | Next / previous slice |
| Space | Play / pause the slices |
| Ctrl+T | Choose a template |
| Ctrl+P | Preview the PDF |
| F7 | Check the report |
| Ctrl+Shift+S | Sign |
| Ctrl+Shift+E | Send to clinic |
| Ctrl+Enter | Send (in the Send window) |
| F5 | Check email now |
| Ctrl+O / Ctrl+Shift+O | Open a file / a folder |
| F1 | This manual |

---

## 16. Questions and answers

**A study I downloaded does not appear.**
Check that **Take studies from Downloads** is on (**Settings → Receiving studies**). Only downloads made after
it was turned on are taken. Pictures-only downloads wait under **Review** above the worklist. Files RadDesk
could not use are listed under **Files that were not imported…**.

**How do I delete a study?**
Right-click it → **Remove from worklist…**. It moves to **Removed**, where you can restore it. RadDesk never
deletes received images (chapter 6).

**What are the "Sample" studies? Are they real patients?**
They are real scans from public research collections (a chest CT from The Cancer Imaging Archive, LIDC-IDRI,
CC BY 3.0; a brain MRI from OpenNeuro's NIMH Healthy Research Volunteer Dataset, CC0), anonymised by those
collections and renamed SAMPLE. Please do not try to identify the people who took part. They come with
RadDesk and are added only when you ask, are labelled **Sample** in the worklist, and are never sent anywhere. Remove them with right-click →
**Remove from worklist…**. The credits are in **Settings → Licence → About RadDesk**.

**Where are the sample studies? Can I open them again later?**
Any time: click **Sample studies** in the left column (or **Open the sample studies** at the top of **Help**) and
choose **Open the sample Chest CT** or **Open the sample Brain MRI**: it opens at once. RadDesk adds them if they
are not there yet and brings them back if you removed them. **Show both in the worklist** selects them there.

**A downloaded study shows "Choose clinic…" although the clinic is set up.**
Downloads carry no sender address. Choose the clinic once: RadDesk learns the name in the images and
recognises the next studies from that clinic by itself (chapter 4). Pictures (JPEG/PNG) always need a choice.

**A RAR file cannot be opened.**
RadDesk says why: password-protected, part of a split archive, or incomplete. On Windows 10, extract the RAR
with WinRAR and use **Import…** on the folder.

**Gmail opens the wrong account.**
**Settings → Receiving studies → Where I read my email…**, choose the right **Gmail account** (First, Second…)
and press **Check it**.

**I cannot sign: "patient name missing".**
Press **Edit details…** and type the patient's name. Every report must name its patient.

**The report went to the wrong place / I need to correct a signed report.**
A signed report is never changed. Use **Add addendum…**; the corrected version (v2) can then be sent.

**Windows says "Windows protected your PC" when I install.**
Click **More info**, then **Run anyway** (chapter 0). This appears because RadDesk has no paid commercial
signature, not because something is wrong. RadDesk from the **Microsoft Store** installs without this warning.

**My antivirus asks about RadDesk.**
Some antivirus programs are careful with new programs. Allow RadDesk if it was downloaded from the official
page.

**The text is too small or too large.**
**Settings → Report design → Text size**: Normal, Large or Larger.

**How do I get a new version?**
When your computer is online, RadDesk looks once a day whether a new version is out. If there is one, an
**Update available** button appears at the top right: it opens the download page. Download and install the new
version over the old one (on a Mac: drag it onto Applications and choose **Replace**). Your studies, reports,
settings and licence stay. RadDesk never updates by itself, and it only asks the download page for its newest
version number. To turn this off: **Settings → Licence**. RadDesk from the **Microsoft Store** has no such button:
the Store updates it by itself.

**Where do I get help?**
Press **Contact us** in the left column (chapter 17).

---

## 17. Contact us

The author of RadDesk, **Kazim Radfar**, is happy to help: with setting up your email, a study that does not
arrive, the report page, a licence, or anything else.

- **In RadDesk**: **Contact us** in the left column, or the **Contact us** button at the top of **Help**.
  **Write an email** opens a new email to the author in your own mailbox; **WhatsApp** opens a chat.
- **Email**: **radreport.contact@gmail.com**
- **WhatsApp**: **@KRadfar**
- **Download page**: https://github.com/kazimradfar/RadDesk

Please never send patient images or names: describe what you were doing and what happened.
