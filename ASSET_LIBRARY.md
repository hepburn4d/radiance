# Radiance Companion — Asset Library

**Status:** Inventory structure approved; initial visual direction agreed; public redistribution rights still to be confirmed.  
**Purpose:** Catalogue visual references and application-ready assets with provenance and usage rights.

## Asset policy

The user has agreed the following initial visual approach for the companion:

- Use the main Radiance box-cover art as the initial branded visual.
- Use placeholders for other decorative artwork rather than extracting a broad set of illustrations.
- Use selected images of cards and instruction pages from the supplied publicly shared PDFs where they materially help explain a component, setup step or rule.

This is the project's design direction, not a legal determination of copyright status. Public availability does not necessarily mean an image is licensed for redistribution, cropping or adaptation. Before the public repository or deployed site is released with these images, confirm that the relevant licence or permission covers the intended use. Keep a record of the rights basis and any attribution requirements. Until confirmed, treat extracted images as provisional and do not represent the rights check as complete.

Keep two categories separate:

1. **Private design references:** page screenshots, crops and samples used to study layout, colour, typography and visual style. Keep these outside public application asset folders unless redistribution is authorised.
2. **Application assets:** assets that are original, explicitly licensed, public domain, or covered by documented permission for the intended public use.

Do not copy an asset into the public app merely because it can be extracted from a PDF.

## Source documents reviewed

- Radiance rulebook.pdf — 128 pages. Useful visual reference points: cover (PDF page 1), components (PDF page 6), card anatomy (PDF page 8), setup (PDF pages 12–21), gameplay and phase examples (PDF pages 42–65), Shade encounter (PDF page 66), companions (PDF page 76), lore (PDF page 98) and iconography (PDF page 126).
- Radiance turn example.pdf — 20 pages. Useful for understanding how printed rules, diagrams and examples are presented in context.

PDF page numbers refer to the PDF page index; printed rulebook page numbers may differ because of front matter.

## Repository structure

| Path | Intended contents | Status |
|---|---|---|
| assets/brand/ | Main box-cover image for initial app branding; no separate logo extraction planned yet | User-approved direction; rights confirmation pending |
| assets/artwork/ | Placeholder artwork initially; avoid additional game illustrations | Placeholders planned |
| assets/icons/game/ | Placeholder symbols initially; selected card imagery may be used as reference visuals | Rights confirmation pending |
| assets/icons/interface/ | Original interface icons or approved icon set | Awaiting selection |
| assets/components/ | Original card frames, panels and decorative UI | Create as needed |
| assets/reference/ | Selected card and instruction-page images used to explain gameplay | Curated; page/source and rights record required |

Folder README files describe intended use. The agreed asset approach is to keep the main box-cover art as the sole initial decorative game image, use neutral placeholders for other artwork, and selectively include card/instruction-page images as functional visual references once their public-use rights are confirmed.

## Initial visual observations

- Cover: deep violet/purple atmosphere, gold radiating geometry and title treatment, dark silhouettes and light effects.
- Rulebook pages: warm cream/parchment backgrounds, dark blue headings and text, compact diagrams and framed explanatory panels.
- Setup and gameplay: diagrams of physical components explain where objects are placed and how steps resolve.
- Iconography: a dedicated reference section exists in the rulebook (printed p.126).

The palette in DESIGN_SYSTEM.md is provisional and must be validated against high-resolution pages before final use.

## Asset record template

For each application asset, record its name and filename, category, source/creator, original source location, licence or written permission, permitted use and attribution requirements, date checked, format, dimensions and restrictions.

## Asset acceptance checklist

- [ ] Source and creator identified
- [ ] Licence or permission verified for public use (public availability alone is not sufficient)
- [ ] Modification and cropping permissions checked
- [ ] Attribution requirements recorded
- [ ] File optimised for web use
- [ ] Mobile rendering checked
- [ ] Entry added to this catalogue

## Do not

- Assume game ownership or PDF access grants redistribution rights.
- Commit private source-page contact sheets as public application artwork.
- Use screenshots containing unnecessary copyrighted card text/art as substitute UI components.
- Add unlicensed fonts or icon packs.
- Reference assets by unstable external URLs.

## Future work

Next: identify the main box-cover image in the supplied rulebook PDF, then shortlist only the card and instruction-page images that materially improve understanding. Record the PDF page, intended app use, crop, source and rights basis for each. Use placeholders for other artwork and original interface graphics/CSS shapes for the app chrome. Confirm the public redistribution/adaptation rights before publishing extracted images in the public repository or deployed site.
