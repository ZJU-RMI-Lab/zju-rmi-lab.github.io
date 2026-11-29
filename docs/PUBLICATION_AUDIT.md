# Publication restoration audit — 2026-11-29

## Scope and preserved baseline

Merged the 21 records in the approved full-site backup (2026-11-24 18:37:15) with all five newly added records. The current 20-record working tree already contained GUIDE; this change restores the other six missing records. Total: **26 Publications entries**, **21 Research entries**. No 2020 papers were restored.

Old papers retain the approved dates, relative ordering, one-topic classifications, bibliography, keywords and useful links. Current summaries and additional PDF/supplement links are retained. Current record IDs remain canonical so the six Home News anchors continue working. Fourteen former IDs are supported as fragment aliases. No publication or deployment has been performed.

## Ordering policy

Sort by the verified publication date for published work; use first arXiv submission for unpublished work. Keep source date precision instead of inventing a day. Conference dates use the first day of the proceedings event, consistent with the approved backup. Bibliographic year and chronological group year remain separate.

Exceptions already approved by the user are preserved: PUMA uses **2026-01-22**, its first arXiv date; SSR is after CReF within August 2026 using an explicit relative-order relation. START keeps its first online publication date **2025-12-18** while its journal citation year is **2026**. LF2WB keeps the approved conference date **2026-06**. These are deliberate, not inferred from file names, BibTeX keys, article issue numbers or merge order.

| Added paper                                                                                                   | Sorting date | Evidence / precision                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design of recognition algorithm for multiclass digital display instrument based on convolution neural network | 2023-09      | [Publisher issue page](https://www.sciencedirect.com/science/article/pii/S2667379723000323), Volume 3(3), September 2023. Crossref also supplies September. OpenAlex gives 2023-08-18, but a primary-source first-online date could not be verified. Do not promote a metadata-deposit date or a cover-date day into a verified publication day. Both possible months place it between Regions/VRP and the nonlinear-system paper. |
| Vision-Assisted Localization and Terrain Reconstruction with Quadruped Robots                                 | 2022-10-23   | [IROS official event history](https://www.rsj.or.jp/event/international/iros), consistent with [Crossref DOI metadata](https://api.crossref.org/works/10.1109/IROS47612.2022.9981897).                                                                                                                                                                                                                                             |
| Unsupervised Transfer Learning For Video Prediction Based on Generative Adversarial Network                   | 2021-11-26   | [M2VIP conference history](https://m2vip.qld4350.com/), consistent with [Crossref DOI metadata](https://api.crossref.org/works/10.1109/M2VIP49856.2021.9665045).                                                                                                                                                                                                                                                                   |
| Learning-based Contact Status Recognition for Peg-in-Hole Assembly                                            | 2021-09-27   | [IROS official event history](https://www.rsj.or.jp/event/international/iros), consistent with [Crossref DOI metadata](https://api.crossref.org/works/10.1109/IROS51168.2021.9636147).                                                                                                                                                                                                                                             |
| Search-based Kinodynamic Motion Planning for Omnidirectional Quadruped Robots                                 | 2021-07-12   | [AIM 2021](https://aim2021.org/), consistent with [Crossref DOI metadata](https://api.crossref.org/works/10.1109/AIM46487.2021.9517405). Formal conference publication takes precedence over its 2020 preprint.                                                                                                                                                                                                                    |

## Research classification

- Perceptive Locomotion: 8 papers (SSR, CReF, LF2WB, PUMA, START, plateau wheeled-legged robot, MOVE, PIE).
- Autonomous Navigation & Exploration: 8 papers (GUIDE, hierarchical exploration, communication-maintained exploration, plane-constrained SLAM, Regions/VRP, bandwidth-constrained exploration, vision-assisted localization, search-based kinodynamic planning).
- Robust Locomotion & Adaptation: 5 papers (multigait, key estimation, gait-conditioned adaptation, hybrid bipedal control, pretrained bounding).
- Vision-Language-Action for Manipulation and Humanoid Whole-Body Control remain empty. Proprioceptive humanoid locomotion is not whole-body manipulation; contact-state recognition for assembly is not a VLA model.

Publications-only historical work: nonlinear-system existence/uniqueness, the legged-robotics editorial, instrument OCR, GAN video prediction, contact-state recognition for assembly. These are kept, not discarded or forced into unrelated topics.

## Citations, search and resources

Restored complete old BibTeX, including CReF/PUMA volume, issue and page range, LF2WB page range and Regions/VRP's Springer/LNCS information. Acronyms are protected from BibTeX case conversion. Display venue names use full names plus abbreviations; no separate DOI button is rendered.

Both pages render the same PublicationEntry component. Search now uses the same central field list with title, authors, venue, citation/sort year, summary and restored keywords. URLs and BibTeX are excluded. Whole-token matching prevents SSR from matching SSRR. LF2WB and Chinese keywords are restored.

Restored the Key Estimation project/video links. CReF's duplicate MP4 is shown once as Video. PUMA's actual MP4 is used for Video, separate from its project-page link. Existing supplemental material remains available. Added an open author-manuscript PDF link for the AIM paper. Resource links that require publisher access are not represented as locally downloaded PDFs.

Cite stays in the resource row and expands below the paper's main grid. Small monospace citation type is preserved. Images retain aspect ratio, align centrally in a common column and have a maximum height of 180px.

## Image review and remaining access limitations

All 21 old PDFs were visually reviewed, as was the newly downloaded [AIM author manuscript](https://arxiv.org/pdf/2011.00806). Twenty-two figures were rendered directly from those PDFs. Eight old selections changed: CReF, GUIDE, LF2WB, Key Estimation, plane-constrained SLAM, gait-conditioned adaptation, Hybrid Bipedal and pretrained bounding. Other old selections were retained where they best explain the work; multigait's overview captures gait transitions and energy cost, and communication/VRP diagrams show coordination or spatial structure better than generic robot photos. The editorial has no technical figure, so its first-page excerpt remains.

GUIDE now uses the wide real-deployment Figure 5 on PDF page 7, without geometric distortion. Each extracted image has page, figure, crop, SHA-256, source and selection reason in **PUBLICATION_IMAGES.json**.

Four existing merged images were kept with corrected intrinsic dimensions because the original PDFs could not be retrieved:

1. Vision-Assisted Localization… (IEEE 9981897).
2. Learning-based Contact Status Recognition… (IEEE 9636147).
3. Unsupervised Transfer Learning For Video Prediction… (IEEE 9665045).
4. Design of recognition algorithm… (Elsevier S2667379723000323).

For the three IEEE papers, searches covered exact titles, authors, institutional pages, arXiv-indexed results, OpenAlex and Semantic Scholar repository locations. No open author PDF was returned; public IEEE download endpoints and normal browser navigation returned access restrictions (including HTTP 418). The Elsevier paper is open access, but the publisher PDF/browser requests failed; its newer HEP archive currently begins in 2024 and its public search did not return this 2023 record. No access control was bypassed. Existing images are visibly retained; their provenance is explicitly marked unresolved rather than claiming original-PDF extraction.

## Name correction

Lab Alumni now reads **Chengyang Zhang (张呈阳)**.

## Complete inventory

- **yussr** — 2026-08 — locomotion — SSR: Scaling Surefooted and Symmetric Humanoid Traversal Toward the Open World
- **hao2026cref** — 2026-08-12 — locomotion — CReF: Cross-Modal and Recurrent Fusion for Depth-Conditioned Humanoid Locomotion
- **guide** — 2026-06-09 — navigation — GUIDE: Goal-Initialized Directional Understanding for End-to-End Legged Navigation
- **luo2026look** — 2026-06 — locomotion — Look Forward to Walk Backward: Efficient Terrain Memory for Backward Locomotion with Forward Vision
- **wang2026puma** — 2026-01-22 — locomotion — PUMA: Perception-Driven Unified Foothold Prior for Mobility Augmented Quadruped Parkour
- **yu2025start** — 2025-12-18 — locomotion — START: Traversing Sparse Footholds with Terrain Reconstruction
- **wang2025efficient** — 2025-09 — control — Efficient learning of robust multigait quadruped locomotion for minimizing the cost of transport
- **plateau-wheel-legged** — 2025-08-13 — locomotion — Wheeled-legged robots for multi-terrain locomotion in plateau environments
- **li2025move** — 2025-05-19 — locomotion — MOVE: Multi-Skill Omnidirectional Legged Locomotion With Limited View in 3D Environments
- **meng2025hierarchical** — 2025-03-17 — navigation — A Hierarchical Region-Based Approach for Efficient Multi-Robot Exploration
- **communication-maintained-exploration** — 2024-10-14 — navigation — Decentralized Communication-Maintained Coordination for Multi-Robot Exploration: Achieving Connectivity and Adaptability
- **wang2024toward** — 2024-10-14 — control — Toward Understanding Key Estimation in Learning Robust Humanoid Locomotion
- **pie** — 2024-09-11 — locomotion — PIE: Parkour With Implicit-Explicit Learning Framework for Legged Robots
- **zhang2024lidar** — 2024-05-20 — navigation — LiDAR-Inertial 3D SLAM with Plane Constraint for Multi-story Building
- **wei2023learning** — 2023-12-12 — control — Learning Gait-conditioned Bipedal Locomotion with Motor Adaptation
- **xue2023efficient** — 2023-10-13 — navigation — Efficient Autonomous Exploration of Unknown Environment Using Regions Segmentation and VRP
- **nonlinear-solution-existence** — 2023-01-09 — Publications only — Existence and uniqueness of the solution to a second-order nonlinear dynamical system model with an unbounded variable and a discontinuous input
- **legged-robotics-editorial** — 2022-12-30 — Publications only — Advances in legged robots control, perception and learning
- **bandwidth-constrained-exploration** — 2022-11-08 — navigation — Towards Coordinated Multi-Robot Exploration under Bandwidth-constrained Conditions
- **wang2022hybrid** — 2022-10-07 — control — Hybrid Bipedal Locomotion Based on Reinforcement Learning and Heuristics
- **wang2022efficient** — 2022-09-25 — control — Efficient learning of robust quadruped bounding using pretrained neural networks
- **wen2023design** — 2023-09 — Publications only — Design of recognition algorithm for multiclass digital display instrument based on convolution neural network
- **zhang2022vision** — 2022-10-23 — navigation — Vision-Assisted Localization and Terrain Reconstruction with Quadruped Robots
- **shi2021unsupervised** — 2021-11-26 — Publications only — Unsupervised Transfer Learning For Video Prediction Based on Generative Adversarial Network
- **yan2021learning** — 2021-09-27 — Publications only — Learning-based Contact Status Recognition for Peg-in-Hole Assembly
- **wang2021search** — 2021-07-12 — navigation — Search-based Kinodynamic Motion Planning for Omnidirectional Quadruped Robots

## Validation completed

- Astro check: 0 errors, 0 warnings, 0 hints. Static build succeeded.
- All 15 repository tests passed, including the exact old-paper subsequence, chronology exceptions, shared records, unique IDs, fragment links and restored search keywords.
- Browser QA covered all five pages at widths 1920, 1440, 844 (landscape), 390 and 320 pixels: no horizontal overflow.
- All 26 thumbnails loaded, with intrinsic dimensions matching their HTML attributes. Research rendered 21 unique records.
- Every Cite interaction on both paper pages kept both the image and Cite button in place.
- SSR, LF2WB, GAN, navigation filtering, empty results and reset were tested in the browser.
- All six Home News links resolved to the correct paper; legacy fragment aliases and Chengyang Zhang's corrected name were checked.
- Desktop and mobile full-page screenshots and the complete thumbnail contact sheet were visually reviewed.

The four original-PDF retrieval limitations listed above remain open; passing UI checks does not imply that those PDFs were retrieved or their figures re-extracted.
