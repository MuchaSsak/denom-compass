# Councils

Data: `src/data/councils.ts` (descriptions + schism timeline). Acceptance: `profiles.ts › councils` (see [[decisions]] D5). Evidence: [raw/research-matrix.md](../../raw/research-matrix.md) section (d) - New Advent, Britannica, OrthodoxWiki, Papal Encyclicals.

## Acceptance as encoded
| Tradition | Councils | Note |
|---|---|---|
| Catholic | 1–21 | All binding |
| Eastern Orthodox | 1–7 | Some also count 879–880 and 1341–51; accept Trullo (692) canons |
| Oriental Orthodox | 1–3 | Reject Chalcedon (451) |
| Church of the East | 1–2 | Did not receive Ephesus; strongly rejects 553 (Theodore is their doctor) |
| Anglican, Lutheran, Reformed, Methodist, Baptist, Pentecostal, Non-denom | 1–4 | Doctrine affirmed under Scripture, not infallible. Anglicans formally the first four; many Lutherans/Reformed the Christology of 1–6; Anglo-Catholics all seven. Most Protestants reject Nicaea II on images (Anglican Art. 22). |
| Anabaptist | 1–2 | Trinitarian, but creeds carry no authority |
| Quaker, Churches of Christ, Adventist | none | No creeds/councils (Trinitarian content held from Scripture) |
| LDS, JW, Oneness | none | Reject Nicene/Constantinopolitan Trinity |

## Key council facts used in UI
1 Nicaea 325 homoousios · 2 Constantinople 381 Spirit, creed · 3 Ephesus 431 Theotokos · 4 Chalcedon 451 two natures · 5 Constantinople II 553 Three Chapters · 6 Constantinople III 680–81 two wills · 7 Nicaea II 787 icons · 8 Constantinople IV 869–70 (Catholic only; East accepts 879–80 instead) · 9–18 medieval Western (Lateran IV 1215 transubstantiation; Florence 1439 purgatory & 7 sacraments) · 19 Trent · 20 Vatican I (infallibility; caused Old Catholic split) · 21 Vatican II.

## Schisms timeline (in `councils.ts › schisms`)
431 Church of the East · 451 Chalcedonian split · 1054 Great Schism · 1517 Reformation · 1525 Anabaptists · 1534 Church of England · 1536–60 Reformed · 1609 Baptists · 1652 Quakers · 1738–84 Methodism · 1830 Stone–Campbell & LDS · 1863 Adventists · 1879 Bible Students → JW (1931) · 1906 Azusa / 1916 Oneness · 20th c. non-denominational.

## Full texts (councils 1-7)
`src/data/councilTexts.ts` (EN) + `src/data/pl/councilTexts.ts` (PL), rendered by `src/components/CouncilTexts.astro` as "The council's own words" (one collapsible block per document, first open). Verbatim doctrinal texts only: creeds, definitions of faith, anathemas, Ephesus's sentence and canon 7; no disciplinary canons or narrative acts. English = Percival, NPNF2 vol. 14 (1900), public domain; Polish = the site's own translation. Sources, inclusion choices and edits: [raw/council-texts.md](../../raw/council-texts.md). Councils 8-21 have no texts yet.
