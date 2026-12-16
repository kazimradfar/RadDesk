# Third-party licenses

## Vazirmatn font

- Project: Vazirmatn by the Vazirmatn Project Authors
- Source: https://github.com/rastikerdar/vazirmatn
- License: SIL Open Font License 1.1
- Files: `radreport/resources/fonts/Vazirmatn-Regular.ttf`, `Vazirmatn-Bold.ttf` (release v33.003) and
  `radreport/resources/fonts/OFL.txt`

The original OFL 1.1 license is included alongside the font.

## Inter font

- Project: Inter by The Inter Project Authors (Rasmus Andersson)
- Source: https://github.com/rsms/inter (release v4.1)
- License: SIL Open Font License 1.1
- Files: `radreport/resources/fonts/inter/Inter-Regular.ttf`, `Inter-SemiBold.ttf`, `Inter-Bold.ttf` and
  `radreport/resources/fonts/inter/LICENSE.txt`
- Used as an optional interface font (Settings → Report design → App font).

## Source Serif 4 font

- Project: Source Serif 4 by The Source Serif 4 Project Authors (Adobe), https://github.com/adobe-fonts/source-serif
- License: SIL Open Font License 1.1 (no Reserved Font Name), full text in
  `radreport/resources/fonts/source-serif/LICENSE.txt`
- File: `radreport/resources/fonts/source-serif/SourceSerif4-SemiBold.ttf`, made from the Google Fonts variable
  font (`SourceSerif4[opsz,wght].ttf`) as a static SemiBold instance (wght 600, opsz 20) with fontTools,
  named "Source Serif 4 SemiBold". Used for big headings only.

## Sample studies (added only when the doctor asks)

Included in the Windows program as `samples/RadReport_samples_v1.zip` (also on the download page). Not part of
RadDesk's own code.

- Chest CT from The Cancer Imaging Archive (TCIA), LIDC-IDRI collection. Licence: Creative Commons Attribution
  3.0 (CC BY 3.0). Armato SG III et al. (2015), doi:10.7937/K9/TCIA.2015.LO9QL9SX; Clark K et al. (2013), The
  Cancer Imaging Archive, J Digit Imaging 26:1045-1057. Changes: identity replaced by SAMPLE, new UIDs, only
  technical fields kept, compressed losslessly (JPEG 2000).
- Brain MRI from OpenNeuro, NIMH Healthy Research Volunteer Dataset, ds005752 v2.1.0
  (doi:10.18112/openneuro.ds005752.v2.1.0). Licence: CC0. Nugent AC et al. (2022), Sci Data 9:518,
  doi:10.1038/s41597-022-01623-9. Changes: 3D T2 volume converted to 2 mm axial DICOM slices named SAMPLE.

## Python packages included in the Windows program

| Package | License |
|---|---|
| PySide6 / Qt 6 | LGPL-3.0 (used as separate, replaceable libraries in the program folder) |
| pydicom | MIT |
| numpy | BSD-3-Clause (and compatible permissive licenses for bundled parts) |
| Pillow | MIT-CMU (HPND) |
| python-gdcm / GDCM | Apache-2.0 (wrapper), BSD-3-Clause (GDCM) |
| pylibjpeg | MIT |
| pylibjpeg-openjpeg / OpenJPEG | MIT / BSD-2-Clause |
| keyring | MIT |
| cryptography | Apache-2.0 or BSD-3-Clause |
| segno (QR codes on signed reports) | BSD-3-Clause |

GPL-only packages are deliberately not used (for example `pylibjpeg-libjpeg` is GPL-3.0).
The full license texts are available from each project's website and package metadata.
