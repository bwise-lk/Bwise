# About Us — Jaffna Heritage Mosaic Image Sources & Licensing

This document records the verified original sources, photographers, commercial licenses, optimization parameters, SHA-256 checksums, and public attribution obligations for all five photographs displayed in the **Jaffna Heritage Mosaic** (`src/components/about/AboutHeritageCollage.tsx`) on the About Us page (`src/pages/AboutPage.tsx`).

Visual direction was researched via Pinterest search themes and fulfilled exclusively with verified, commercially licensed originals from Wikimedia Commons (4 new landmarks) and Pexels (reused existing boat photograph). All four new production assets are local sRGB WebP files with EXIF orientation normalized and metadata stripped.

---

## Creative Commons Attribution & ShareAlike Compliance

- **Public Website Attribution**: Implemented immediately below the mosaic in `src/components/about/AboutHeritageCollage.tsx` via an accessible native `<details>` / `<summary>` disclosure (`Photo credits`) containing each photographer's name, clickable original source link, clickable license link, and accurate modification notice.
- **ShareAlike (`CC BY-SA 3.0` / `CC BY-SA 4.0`) Scope**: The three optimized WebP adaptations (`nallur-kandaswamy-temple.webp`, `king-sangiliyan-statue.webp`, `jaffna-fort.webp`) remain licensed under their respective `CC BY-SA 3.0` / `CC BY-SA 4.0` licenses. Those licenses apply strictly to those photographic image files and adaptations, not to unrelated Bwise application source code.
- **No Unnecessary Upscaling**: `jaffna-archaeological-museum.webp` (`MUS-02`) is preserved at its native `1024 × 768` dimensions.
- **Reused Boat Asset**: `public/assets/pages/about/story/jaffna-roots.webp` is reused byte-for-byte without modification or duplication.

---

## Five-Image Asset Manifest

### 1. Top Left — Nallur Kandaswamy Temple (`NAL-02`)
- **Production File**: `public/assets/pages/about/story/heritage/nallur-kandaswamy-temple.webp`
- **Photographer**: Lucas105
- **Original Source Page**: https://commons.wikimedia.org/wiki/File:Nallur_Kandaswamy_temple.jpg
- **Original Direct File URL**: https://upload.wikimedia.org/wikipedia/commons/c/cc/Nallur_Kandaswamy_temple.jpg
- **License**: [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- **Date Verified & Downloaded**: `2026-12-05`
- **Original Dimensions / Size**: `3648 × 2736` px (`3,832.01 KB` / `3,923,977` bytes)
- **Optimized Dimensions / Size**: `1400 × 1050` px (`143.93 KB` / `147,384` bytes — **96.24% reduction**, sRGB WebP q82)
- **SHA-256**: `114B2EA2EF9334AF6534E86EC9D208E959606756675588939879B0188D27B3F2`
- **Recommended `object-position`**: `30% 35%`
- **Alternative Text**: `Terracotta gopuram and golden entrance arch of Nallur Kandaswamy Temple against a clear blue sky in Jaffna, Sri Lanka.`
- **Modifications**: Resized from `3648×2736` to `1400×1050`, converted to sRGB WebP, and cropped via CSS `object-fit: cover` for display.

### 2. Top Right — Statue of King Sangiliyan (`SAN-01`)
- **Production File**: `public/assets/pages/about/story/heritage/king-sangiliyan-statue.webp`
- **Photographer**: Yercaud-elango
- **Original Source Page**: https://commons.wikimedia.org/wiki/File:Sangiliyan_statue-1-jaffna-Sri_Lanka.jpg
- **Original Direct File URL**: https://upload.wikimedia.org/wikipedia/commons/d/d1/Sangiliyan_statue-1-jaffna-Sri_Lanka.jpg
- **License**: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- **Date Verified & Downloaded**: `2026-12-05`
- **Original Dimensions / Size**: `4608 × 3456` px (`3,358.62 KB` / `3,439,223` bytes)
- **Optimized Dimensions / Size**: `1400 × 1050` px (`241.15 KiB` / `246,942` bytes — **92.82% reduction**, sRGB WebP q82; dense foliage preserved without aggressive compression artifacts)
- **SHA-256**: `CCAF482C89F9E34498C525E045653DC90F68A7598A213B1723068400CD105FAA`
- **Recommended `object-position`**: `55% 22%`
- **Alternative Text**: `Golden equestrian statue of King Sangiliyan mounted on a stone pedestal surrounded by trees in Jaffna, Sri Lanka.`
- **Modifications**: Resized from `4608×3456` to `1400×1050`, converted to sRGB WebP, and cropped via CSS `object-fit: cover` for display.

### 3. Bottom Left — Jaffna Fort (`FOR-01`)
- **Production File**: `public/assets/pages/about/story/heritage/jaffna-fort.webp`
- **Photographer**: Rehman Abubakr
- **Original Source Page**: https://commons.wikimedia.org/wiki/File:Jaffna_Fort_(1).jpg
- **Original Direct File URL**: https://upload.wikimedia.org/wikipedia/commons/7/79/Jaffna_Fort_%281%29.jpg
- **License**: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- **Date Verified & Downloaded**: `2026-12-05`
- **Original Dimensions / Size**: `4608 × 3456` px (`6,492.44 KB` / `6,648,254` bytes)
- **Optimized Dimensions / Size**: `1400 × 1050` px (`146.06 KiB` / `149,568` bytes — **97.75% reduction**, sRGB WebP q82)
- **SHA-256**: `0B98E7D45725EFA6FA07006AE1B9D75D5682A2BDE8D50E741D37A20208B73457`
- **Recommended `object-position`**: `22% 58%`
- **Alternative Text**: `Historic stone ramparts, arched entrance gateway, and calm moat of Jaffna Fort under a clear blue sky in Sri Lanka.`
- **Modifications**: Resized from `4608×3456` to `1400×1050`, converted to sRGB WebP, and cropped via CSS `object-fit: cover` for display.

### 4. Bottom Right — Jaffna Archaeological Museum (`MUS-02`)
- **Production File**: `public/assets/pages/about/story/heritage/jaffna-archaeological-museum.webp`
- **Photographer**: David Stanley (Nanaimo, Canada)
- **Original Source Page**: https://commons.wikimedia.org/wiki/File:Jaffna_Archaeological_Museum_(43381375530).jpg
- **Original Direct File URL**: https://upload.wikimedia.org/wikipedia/commons/9/94/Jaffna_Archaeological_Museum_%2843381375530%29.jpg
- **License**: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- **Date Verified & Downloaded**: `2026-12-05`
- **Original Dimensions / Size**: `1024 × 768` px (`191.35 KB` / `195,938` bytes)
- **Optimized Dimensions / Size**: `1024 × 768` px (`155.50 KiB` / `159,236` bytes — **18.73% reduction**, native resolution preserved without upscaling, sRGB WebP q82)
- **SHA-256**: `C5A5DE42DC544E35F3F476412CB73B0D1560E5DE90B07B5A06648E359679DD67`
- **Recommended `object-position`**: `62% 50%`
- **Alternative Text**: `Sunlit exterior entrance, terracotta tiled roof, and trilingual signboard of the Jaffna Archaeological Museum in Nallur, Sri Lanka.`
- **Modifications**: Converted to sRGB WebP at native `1024×768` resolution and cropped via CSS `object-fit: cover` for display.

### 5. Centre Circle — Jaffna Fishing Boats (Reused Existing Asset)
- **Production File**: `public/assets/pages/about/story/jaffna-roots.webp` *(reused untouched)*
- **Photographer**: Namal Siriwardana
- **Original Source Page**: https://www.pexels.com/photo/34011153/ (see `docs/about-image-sources.md`)
- **License**: [Pexels License](https://www.pexels.com/license/)
- **Optimized Dimensions / Size**: `2400 × 1600` px (`183.62 KB` / `188,030` bytes)
- **SHA-256**: `19F8590B71D31926C5BCC6E1A832BC4BCA6AE10AB0A58408729F8C6570337EC6` *(verified unchanged)*
- **Recommended `object-position`**: `46% 54%`
- **Alternative Text**: `Colourful fishing boats reflected in calm coastal waters at sunset in Jaffna, Sri Lanka.`
- **Modifications**: Reused without file modification; displayed inside a circular frame via CSS `object-fit: cover`.
