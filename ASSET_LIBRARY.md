# Radiance Companion — Asset Library

**Status:** Inventory structure approved; no extracted game artwork approved for public redistribution.  
**Purpose:** Catalogue visual references and application-ready assets with provenance and usage rights.

## Asset policy

The supplied Radiance PDFs are visual reference sources. Their availability in this project does not, by itself, grant permission to redistribute logos, illustrations, card art, board art, icons or other copyrighted material in a public GitHub repository or deployed website.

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
| assets/brand/ | Approved logo files and brand marks | Awaiting rights review |
| assets/artwork/ | Approved backgrounds and illustrations | Awaiting rights review |
| assets/icons/game/ | Approved game-specific symbols | Awaiting rights review |
| assets/icons/interface/ | Original interface icons or approved icon set | Awaiting selection |
| assets/components/ | Original card frames, panels and decorative UI | Create as needed |
| assets/reference/ | Public-safe visual references and documentation | Curated references only |

Folder README files describe intended use. Do not add copyrighted source-page images without approval.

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
- [ ] Licence or permission verified for public use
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

Once permission is known, assess whether the official logo, selected game symbols and a small number of illustrations can be included. Until then, use original interface graphics, CSS shapes and appropriately licensed generic icons.
