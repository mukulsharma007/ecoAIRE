# EcoAIRE

### Interactive Exploration of a Scientific Hypothesis in Freshwater Ecology

**Live app: https://mukulsharma007.github.io/ecoAIRE/**

An interactive comparison of three freshwater studies that test the biotic resistance hypothesis, built around one simple question: **Do many species keep newcomers out?** I made it for the EcoAIRE candidate screening task at TIB (Ref. 44/2026).

The idea behind the page is simple: you should be able to see at a glance how the three studies differ, and every short statement should take you to the exact place in the paper where it comes from.

## A walk through the page

The screenshots below follow the page from top to bottom, in the order a visitor sees it.

### 1. The question

The page opens with the question in plain words and the hypothesis as the Hi Knowledge network defines it. The drawing shows the idea behind it: a pond full of fish, and a newcomer trying to get in.

![Header with the question and the hypothesis](screenshots/overview.png)

### 2. Three studies, three answers

Each study gets a card with its answer: **Yes** for Gu et al. (2014), **Not sure** for Fernandes et al. (2013) and **No** for Leprieur et al. (2008). The card says what was studied, what the invader was, where and how the study was done, and how large the study area was. **Details and sources** opens the full reference, the DOI, the Hi Knowledge expert rating, the authors' own conclusion and the row in the expert Excel sheet.

![The three studies as cards](screenshots/cards.png)

### 3. From a fish tank to the whole world

The three studies looked at nature at very different sizes: 150-litre tanks and river sites (Gu), small patches in streams (Fernandes) and river basins all over the world (Leprieur). This alone already hints at why their answers differ.

![The scale from fish tank to whole world](screenshots/scale.png)

### 4. Compare them row by row

The grid follows the H-O-C-E framework, with one plain question per row: what they asked (Hypothesis), how they tested it, counted diversity and measured the invader (Operationalization), where and at what size (Context), and what they found (Evidence). Clicking a box opens a panel with the notes behind it: a short summary, the exact quote, and the section and page where it appears. In the screenshot, the Hypothesis panel of Gu et al. (2014) is open.

![Comparison grid with the details panel open](screenshots/compare.png)

### 5. Open the source

Every note has an **Open the source** button. It opens the paper in PDF.js on the right page and highlights the quoted passage, so each statement can be checked in a few seconds. Here it opens Gu et al. (2014) on page 2, at the sentence where the authors widen the meaning of resistance to the growth and biomass of an invader that is already established.

!["Open the source" opens the paper in PDF.js with the passage highlighted](screenshots/source.png)

### 6. Differences

The last part explains why the studies don't agree. The differences are sorted into two groups. "Different ruler" means the studies ask the same question but measure it in another way. "Different idea" means the question itself is not the same. **Show me** marks the boxes in the grid that a difference is about. At the bottom of the page, "Where this comes from" lists the three papers with their DOIs.

![Differences in measurement and in meaning](screenshots/differences.png)

### 7. On a phone

The page also works on small screens. The cards sit one below the other, and the scale and the grid rearrange themselves to fit the narrow screen, so nothing needs zooming.

<img src="screenshots/phone.png" alt="The page on a phone" width="280">

## The hypothesis

> An ecosystem with high biodiversity is more resistant against non-native species than an ecosystem with lower biodiversity.

This is the definition used by the [Hi Knowledge invasion biology network](https://v2020.hi-knowledge.org/invasion-biology/). In simple words: a place with many species should leave less room for newcomers, because the space and food are already being used. The idea is old, but studies still disagree about it, especially about whether it holds at large scales.

## The three studies

| Study | Answer | Hi Knowledge rating (Excel row) | What and where | How |
|---|---|---|---|---|
| Gu et al. 2014 | Yes | Supported (row 71) | Fish, with Nile tilapia as the invader; 5 river sites and 21 tanks in South China | Tank experiment and fishery surveys |
| Fernandes et al. 2013 | Not sure | Undecided (row 63) | Water plants, with signal grass (*Urochloa arrecta*) as the invader; 8 streams in Brazil | Compared stream patches with and without the grass |
| Leprieur et al. 2008 | No | Questioned (row 95) | Fish; 1,055 river basins worldwide | Global statistical analysis |

The row numbers refer to the sheet "Relevant papers" in the [expert-annotated Excel sheet on biotic resistance](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Biotic_resistance.xlsx).

### References

1. Gu, D.E., Luo, D., Xu, M., Ma, G.M., Mu, X.D., Luo, J.R. & Hu, Y.C. (2014). Species diversity defends against the invasion of Nile tilapia (*Oreochromis niloticus*). *Knowledge and Management of Aquatic Ecosystems*, 414, 07. https://doi.org/10.1051/kmae/2014018
2. Fernandes, L.F.G., Teixeira, M.C. & Thomaz, S.M. (2013). Diversity and biomass of native macrophytes are negatively related to dominance of an invasive Poaceae in Brazilian sub-tropical streams. *Acta Limnologica Brasiliensia*, 25(2), 202–209. https://doi.org/10.1590/S2179-975X2013000200011
3. Leprieur, F., Beauchard, O., Blanchet, S., Oberdorff, T. & Brosse, S. (2008). Fish invasions in the world's river systems: when natural processes are blurred by human activities. *PLoS Biology*, 6(2), e28. https://doi.org/10.1371/journal.pbio.0060028

## Methodology

**Choosing the hypothesis.** I picked biotic resistance because the idea is easy to explain, the expert sheet lists many freshwater studies on it, and there is a real open question about it: small-scale studies often support it, while large-scale studies often do not.

**Choosing the studies.** The "Relevant papers" sheet of the expert Excel file lists 154 papers, and 19 of them are marked as freshwater studies. From these I chose three that differ as much as possible: a tank experiment combined with fishery surveys (Gu et al. 2014), a comparison of stream patches with and without an invasive grass (Fernandes et al. 2013), and a global analysis of river basins (Leprieur et al. 2008). They also received three different expert ratings: supported, undecided and questioned.

**Reading the papers with H-O-C-E.** For each paper I noted what it claims (H), how it measures diversity and the success of the invader (O), the place, the scale and other factors that matter (C), and what it found, with its limits (E). Every note has a short summary, an exact quote, the section, the page and, where relevant, the figure or table. All of this is stored in `data/studies.json`, and the whole page is built from that file.

**Keeping it simple but traceable.** The grid shows short, plain sentences, so the studies can be compared quickly. The full note sits behind each box, and its "Open the source" button opens the paper at the right page with the quote highlighted. I chose highlight phrases that appear only once in each paper, so the viewer always lands on the right passage.

**Measurement or meaning.** I sorted the differences with one rule. If two studies ask the same question but measure it in another way, it is a difference in measurement, for example counting species in a fishery catch versus in a whole river basin. If the question itself changes, it is a difference in meaning. Three examples: whether high diversity is the cause or the result of fewer invaders; whether "resistance" means that an invader grows less or that it never gets established; and whether the effect is looked for in a tank or across the world.

**Checking the numbers.** I compared numbers in the text with the figures and tables. In Gu et al. (2014), the species numbers of the five sites are listed in the Results (p. 6) in the reverse order from Figure 3, and only the order in the figure fits the negative trend that the paper reports. The app shows this as a note under Evidence.

**Limits.** Three studies cannot cover the whole debate. Short texts always simplify, and the sorting into measurement and meaning is my own reading. The expert ratings are taken from the Hi Knowledge sheet as they are.

## Extracted material

All information taken from the papers is in [`data/studies.json`](data/studies.json). For each study it contains the short comparison texts, the H-O-C-E notes (summary, quote, section, page, PDF page, figure or table, and the phrase to highlight), the expert rating, the authors' conclusion and the coding in the expert sheet. The file also holds the list of differences between the studies. No separate empirical dataset was used, as the task allows.

## How the source links work

I didn't want the source links to drop readers at the top of a long PDF, so every note points to the exact passage. For this the repository includes Mozilla's PDF viewer [PDF.js, version 6.5.438](https://github.com/mozilla/pdf.js/releases/tag/v6.5.438) in the `pdfjs/` folder, and copies of the three papers in `papers/`.

When you click "Open the source", the page opens a link like this one:

```
pdfjs/web/viewer.html?file=../../papers/gu2014.pdf#page=2&search=exploring%20whether%20differences...&phrase=true
```

PDF.js opens the paper on page 2 and highlights the words after `search=`. Everything runs in the browser on GitHub Pages; no server is needed. In `data/studies.json`, each study's `pdfFile` names its PDF, and each note's `pdfPage` and `textFragment` give the page and the words to highlight.

## Running it on your own computer

The page loads its code and data from separate files, which browsers only allow through a web server. If you open `index.html` with a double-click, you will only see a short note explaining this. In the project folder, run:

```
python -m http.server
```

and open http://localhost:8000. Nothing has to be installed or built. To change a text, edit `data/studies.json` and reload the page.

## Repository structure

The page is plain HTML, CSS and JavaScript, without frameworks or a build step.

```
index.html          the page structure; JavaScript fills in the sections
assets/             favicon and the pond drawing in the header
css/
  base.css          colours, fonts, buttons and the Yes / Not sure / No badges
  layout.css        header, sections and footer
  components.css    study cards, scale, comparison grid and differences
  sheet.css         the details panel
js/
  main.js           starts the page, draws the sections and handles clicks
  data.js           loads data/studies.json
  views.js          HTML for the cards, scale, grid, differences and sources
  sheet.js          the details panel
  sources.js        the "Open the source" links
  text.js           turns texts from the data into safe HTML
  icons.js          the line icons
  config.js         answers, H-O-C-E parts, grid rows and kinds of difference
  file-notice.js    the note shown when index.html is opened as a file
data/
  studies.json      everything extracted from the three papers
papers/             the three papers, opened by PDF.js
pdfjs/              Mozilla PDF.js 6.5.438
screenshots/        the images in this README
```

## Design

I wanted the page to be readable for anyone, not only for ecologists. Each study keeps the same picture everywhere on the page (fish, plant, globe), so you can follow it without reading. The answers use traffic-light colours together with a tick, a question mark and a cross, so they also work for people who don't see colours well. The headings use Fredoka and the text uses Lexend, a font made for easy reading. Both are loaded from [Bunny Fonts](https://fonts.bunny.net), which does not track visitors. The icons and the pond drawing were made for this page. The layout also works on phones.

## Use of AI tools

I used Claude (Anthropic) as an assistant throughout this task:

- It helped me understand the task, go through the expert Excel sheet and shortlist the freshwater studies.
- It drafted the code of the page (layout, styles, icons, drawing, interactions and file structure) and the format of `data/studies.json`. I reviewed and changed parts of the code and set up the site on GitHub Pages.
- It read the three PDFs and drafted the H-O-C-E notes: summaries, quotes, page numbers and figure and table references, as well as the short comparison texts and the differences. It checked every quote against the text of the PDFs with a script and tested that each "Open the source" link highlights the right passage.
- It noticed that the species numbers in the text of Gu et al. (2014) don't match Figure 3, and checked this against the paper's own catch data.
- It helped me write this README.

I chose the hypothesis and the three studies, added PDF.js and the papers to the site, edited the texts and code, and read the papers to check the notes.

## Credits

- PDF.js by Mozilla is used under the Apache License 2.0; its licence is in `pdfjs/LICENSE`.
- The three papers are free to read online. The copies in `papers/` are only there so that the viewer can open them, and the copyright stays with the authors and publishers. Leprieur et al. (2008) is published under the Creative Commons Attribution License.
- The hypothesis, its definition and the expert ratings come from the Hi Knowledge network.
- Fredoka and Lexend are published under the SIL Open Font License.