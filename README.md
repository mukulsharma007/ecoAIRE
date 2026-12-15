# Do many species keep newcomers out?

**Live app:** TODO: https://<username>.github.io/<repo-name>/

A visual, interactive comparison of three freshwater studies that test the **biotic resistance hypothesis**. The page is designed to be understood at a glance, while every short statement still leads to the exact passage, page, figure or table in the paper.

Built for the EcoAIRE candidate screening task at TIB (Ref. 44/2026).

<!-- TODO: add screenshots of the live page to the screenshots/ folder -->
![The question and the hypothesis](screenshots/overview.png)
![Three studies, three answers](screenshots/cards.png)
![Row-by-row comparison with the details panel open](screenshots/compare.png)

## What the page shows

- **Three study cards** with a clear answer (Yes, Not sure, No), what was studied, the invader, the place, the method and the spatial scale.
- **A scale from fish tank to whole world**, showing that each study looked at nature at a different size.
- **A row-by-row comparison** that follows the H-O-C-E framework (Hypothesis, Operationalization, Context, Evidence), with one short plain-language question per row.
- **Details on click:** every box opens a panel with a summary, the exact quote, where it appears in the paper (section, page, figure or table) and links that open the paper at that place.
- **Why they don't agree:** differences sorted into "different ruler" (measurement) and "different idea" (meaning). "Show me" highlights the boxes involved.
- **Three opinions per study:** the Hi Knowledge expert rating, the authors' conclusion and my own reading.

## The hypothesis

> An ecosystem with high biodiversity is more resistant against non-native species than an ecosystem with lower biodiversity.

Definition from the [Hi Knowledge invasion biology network](https://v2020.hi-knowledge.org/invasion-biology/).

TODO: two or three sentences in your own words.

## The three studies

| Study | Answer | Hi Knowledge rating (Excel row) | What and where | Method |
|---|---|---|---|---|
| Gu et al. 2014 | Yes | Supported (row 71) | Fish, with Nile tilapia as the invader; 5 river sites and 21 tanks in South China | Tank experiment and fishery surveys |
| Fernandes et al. 2013 | Not sure | Undecided (row 63) | Water plants, with signal grass (*Urochloa arrecta*) as the invader; 8 streams in Brazil | Compared spots with and without the grass |
| Leprieur et al. 2008 | No | Questioned (row 95) | Fish; 1,055 river basins worldwide | Global data analysis |

Row numbers refer to the sheet "Relevant papers" in the [expert-annotated Excel sheet on biotic resistance](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Biotic_resistance.xlsx).

### References

1. Gu, D.E., Luo, D., Xu, M., Ma, G.M., Mu, X.D., Luo, J.R. & Hu, Y.C. (2014). Species diversity defends against the invasion of Nile tilapia (*Oreochromis niloticus*). *Knowledge and Management of Aquatic Ecosystems*, 414, 07. https://doi.org/10.1051/kmae/2014018
2. Fernandes, L.F.G., Teixeira, M.C. & Thomaz, S.M. (2013). Diversity and biomass of native macrophytes are negatively related to dominance of an invasive Poaceae in Brazilian sub-tropical streams. *Acta Limnologica Brasiliensia*, 25(2), 202–209. https://doi.org/10.1590/S2179-975X2013000200011
3. Leprieur, F., Beauchard, O., Blanchet, S., Oberdorff, T. & Brosse, S. (2008). Fish invasions in the world's river systems: when natural processes are blurred by human activities. *PLoS Biology*, 6(2), e28. https://doi.org/10.1371/journal.pbio.0060028

## Methodology

TODO: keep this section to one page.

1. **Hypothesis.** TODO: why biotic resistance (a clear idea, many freshwater studies in the expert sheet, an open debate about scale).
2. **Choosing the studies.** TODO: for example, from the biotic resistance Excel sheet I kept the studies tagged as freshwater (19 papers, listed in `data/biotic_resistance_freshwater_studies.csv`) and chose three that differ in method (experiment, field comparison, global analysis), in scale, in their measures and in their expert rating (Supported, Undecided, Questioned). All three are open access.
3. **Extracting H-O-C-E.** TODO: adapt in your own words, for example: for each paper I took the hypothesis statement (H), the variables and design (O), the setting and scale (C) and the results and caveats (E). Each note records a short exact quote, the section, the printed page, the page in the PDF file and any figure or table. Every quote was checked automatically against the text of the cited PDF page with `scripts/check_quotes.py`.
4. **Simplifying without losing precision.** TODO: how you wrote the short plain-language versions shown on the page and kept the full notes, quotes and locations behind each box.
5. **Measurement or meaning.** TODO: your rule, for example: a *measurement* difference uses another variable or design for the same claim; a *meaning* difference changes the claim itself, such as which way cause and effect run, or whether "resistance" means one invader growing less or fewer invaders settling at all.
6. **Limitations.** TODO: for example, only three studies, my own reading of the papers, short texts necessarily simplify.
7. **Checking the papers.** TODO: for example: numbers in the text were compared with the figures and tables. In Gu et al. 2014 the species numbers of the five sites are listed in the Results text (p. 6) in the reverse order from Figure 3; only the figure's order fits the reported negative trend. The app shows this as an Evidence note.

## Extracted material

| File | What it holds |
|---|---|
| `data/studies.json` | Everything taken from the three papers. Per study: the short comparison texts (`compare`), the H-O-C-E notes (`notes`: summary, exact quote, section, printed page, PDF page, figure or table, highlight phrase), the three opinions and the coding in the expert sheet. Plus the list of differences (`differences`). The whole page is drawn from this file. |
| `data/biotic_resistance_freshwater_studies.csv` | The 19 freshwater studies in the Hi Knowledge sheet on biotic resistance, with their expert coding; the three chosen studies and two alternatives are marked. |

No separate empirical dataset is used.

## Running and editing

**Live:** open the GitHub Pages link at the top.

**On your own computer:** the page loads its code and data from separate files, and browsers only allow that through a web server. Double-clicking `index.html` therefore shows a short notice instead of the page. Start a small server in the project folder:

```
python -m http.server
```

and open http://localhost:8000. The Live Server extension in VS Code works too.

**Editing the content:** change `data/studies.json` and reload the page. Every `TODO` is highlighted on the page and the number left is shown at the top. If the file contains a JSON mistake, the page says so.

**Checking the quotes:** save the three PDFs as `papers/gu2014.pdf`, `papers/fernandes2013.pdf` and `papers/leprieur2008.pdf` (the download links are the `pdfUrl` fields in `data/studies.json`), then run:

```
pip install -r scripts/requirements.txt
python scripts/check_quotes.py
```

The `papers/` folder is listed in `.gitignore`, so the PDFs are not published with the repository.

**Publishing:** in the repository settings, open Pages and deploy from the `main` branch, root folder. There is no build step.

## Repository structure

Plain HTML, CSS and JavaScript modules: no framework, no build step, nothing to install.

```
index.html              structure of the page; JavaScript fills in the sections
assets/
  favicon.svg           browser tab icon
  pond.svg              illustration in the header
css/
  base.css              colours, fonts, buttons and answer badges
  layout.css            header, sections, sources and footer
  components.css        study cards, scale, comparison grid and differences
  sheet.css             details panel
js/
  main.js               starts the page, draws the sections and handles clicks
  data.js               loads data/studies.json
  views.js              HTML for the cards, scale, grid, differences and sources
  sheet.js              HTML for the details panel, opening and closing it
  sources.js            links to the exact place in a paper
  text.js               safe HTML and TODO marking
  icons.js              line icons
  config.js             answers, H-O-C-E parts, grid rows and kinds of difference
  file-notice.js        hint shown when index.html is opened as a file
data/
  studies.json          everything extracted from the three papers
  biotic_resistance_freshwater_studies.csv   freshwater studies in the expert sheet
scripts/
  check_quotes.py       checks every quote against the PDFs
  requirements.txt      Python package for the check
screenshots/            screenshots used in this README
.gitignore              keeps the PDFs (papers/) out of the repository
.nojekyll               tells GitHub Pages to publish the files as they are
```

## Design notes

- Built for understanding at a glance: big answers, simple pictures, one short question per row, and details only on request.
- Each study has its own picture (fish, plant, globe) that is used everywhere on the page, so it can be recognised without reading.
- The answers use traffic-light colours together with symbols (tick, question mark, cross), so they also work without colour vision.
- Fonts: Fredoka for headings and Lexend for text, which was designed to make reading easier. Both are loaded from [Bunny Fonts](https://fonts.bunny.net), which does not log visitors. Without an internet connection the page falls back to system fonts.
- The icons and the pond illustration are simple drawings made for this page.

## Use of AI tools

TODO: describe honestly what you used and for what, for example:
- The code for the page (layout, styles, icons, interactions and the file structure) and the data format were drafted with Claude (Anthropic) and then reviewed and adapted by me.
- Claude helped me shortlist studies from the Hi Knowledge Excel sheet and draft first summaries from the abstracts.
- Claude extracted quotes, page numbers and figure and table references from the PDFs of the papers; `scripts/check_quotes.py` confirmed that every quote appears on the cited page.
- Claude noticed that the site species numbers in the Results text of Gu et al. 2014 run in the reverse order from Figure 3, and checked this against the paper's own catch data.
- I checked all notes, quotes and page references against the original papers.

## Licence

TODO: for example, code under the MIT licence. Quotes from the publications remain the property of their authors and publishers and are used for reference only.
