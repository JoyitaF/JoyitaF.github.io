<!--
  HOW TO EDIT
  - This file is the whole site. Edit it on github.com (pencil icon), then Commit.
  - Top block (before the first ##): your name, two subtitle lines, a row of buttons.
  - Optional photo: upload photo.jpg next to this file and add a line  ![me](photo.jpg)
    in the top block. The site turns it into a 1-bit dithered picture.
  - CV button: upload cv.pdf and add  [CV](cv.pdf)  to the button row.
  - Every ## heading becomes a section and a tab automatically.
  - News, highlighted (game dialogue box): a block of lines starting with ">".
      > **Dec 2026** · First line, shown before anyone taps.
      > Each further ">" line is one more tap of dialogue.
      > [Preprint](https://...) [Code](https://...)      <- optional: a line of only links becomes the choice menu
    Leave an empty line between boxes. Put the newest box first.
  - News, regular: "- **Date** · text" lines under the boxes. These appear only on the archive page.
    The archive (archive.html) builds itself from ALL news, highlighted ones included, grouped by year.
    When a highlight gets old, turn it into a regular "- " line and it leaves the home page.
  - Small grey buttons: write a link with backticks, like  [`code`](https://...)
  - Text between these arrows is hidden from the page.
  - To bring the music section back, paste this at the bottom:
      ## Music
      Outside the lab I'm a songwriter-producer and singer, working across alternative pop, rock and electronic music.
      [`listen`](https://...)
-->

# Joyita F.
MSc student · Bioinformatics & Computational Biology
CMB@CU, Chulalongkorn University, Bangkok

[Email](mailto:joyitaresearch@gmail.com) [Scholar](https://scholar.google.com/citations?user=692rt6MAAAAJ) [ORCID](https://orcid.org/0009-0005-2909-7672) [GitHub](https://github.com/JoyitaF) [LinkedIn](https://www.linkedin.com/in/joyita-faruk)

## About

I'm an MSc student in [Bioinformatics and Computational Biology](https://www.bioinfo.cuii.chula.ac.th/en/people/) at Chulalongkorn University, Bangkok, in the [Computational Molecular Biology Group (CMB@CU)](https://cmbcu.github.io/) with Dr. Sira Sriswasdi, supported by the [Chula LINK Scholarship](https://www.chula.ac.th/en/news/298837/). My thesis asks how the characteristics of a molecular system can help choose the best sampling policy in adaptive molecular dynamics. I also work on how well AlphaFold2 captures the conformational dynamics of GPCRs. From December 2026 I'm an exchange student at The University of Osaka through its [International Certificate Program (OUICP)](https://www.osaka-u.ac.jp/en/international/action/asean/osaka-university-international-certificate-program). Before this, I did a BSc in Computer Science at [Independent University, Bangladesh (IUB)](https://iub.ac.bd/), and worked as a data scientist at [SimpliSolve](https://simplisolve.us/) and a genomics intern.

**Interests:** machine learning for molecular systems · molecular-dynamics sampling and evaluation · protein conformational dynamics · computational structural biology

## News

> **Nov 2026** · Big news! My preprint is submitted to bioRxiv!
> It finds that AlphaFold2 recovers selected motion features in five GPCRs but misses the conformational distributions that molecular dynamics samples.
> Want to take a look at the code and data?
> [Preprint](#) [Code](https://github.com/JoyitaF/gpcr-af2-md-ensembles) [Data](https://doi.org/10.5281/zenodo.24592084)

> **Dec 2026** · I'm heading to Osaka!
> I'll be a graduate exchange student at The University of Osaka's Graduate School of Engineering, in the OUICP programme in Advanced Industrial Biotechnology, from Dec 2026 to Aug 2027.
> [About OUICP](https://www.osaka-u.ac.jp/en/international/action/asean/osaka-university-international-certificate-program)

> **Oct 2026** · New paper in Receptors!
> With Ben Cummins and Christina Fragel, we looked at how precise AI co-folded GPCR structures need to be for ligand-specific elastic network dynamics.
> [Paper](https://doi.org/10.3390/receptors5040032)

- **Oct 2026** · Presented my MSc thesis proposal on adaptive molecular dynamics.
- **Jul 2026** · Awarded the [Chula LINK Scholarship](https://www.chula.ac.th/en/news/298837/) (full tuition and living stipend).
- **Jun 2026** · Our GPCR project began at [CompBio Asia 2026](https://www.umt.edu/comp-bio-asia/) (National University of Singapore), which I attended on a workshop scholarship.
- **2026** · Selected as a final candidate for the UOsaka ASEAN Campus Scholarship for summer 2027.
- **Jan 2026** · Started my MSc at Chulalongkorn University.
- **Sep 2025** · BSc in Computer Science conferred by Independent University, Bangladesh ([graduate list, p. 115](https://iub.ac.bd/document/26th-convocation_graduate-list-compressed-68c546c1-ca7d-4d2b-be9f-6797902e5487.pdf#page=115)).
- **Aug 2025** · Organized the IUB–SimpliSolve AI Innovators Talent Hunt 2025, a recommendation challenge for ~100 students.
- **2025** · Promoted to Data Scientist at SimpliSolve.
- **Jun 2025** · Joined [SimpliSolve](https://simplisolve.us/)'s R&D team as a Junior Data Scientist.
- **Feb 2025** · Started a genomics internship at Genereveal.
- **Sep 2024** · Presented my first-author [paper](https://doi.org/10.1109/ICMLC63072.2024.10935113) at ICMLC 2024 in Miyazaki, Japan.
- **Mar 2024** · [First place in the Three-Minute Thesis competition](https://iub.ac.bd/news-and-events/news-archive/2024-March/65eff69acced99a73e7ae46a) at IUB's CSE Annual Research Day, with a talk on automatic kidney tumor segmentation using AI.
- **2024** · Named to the Vice Chancellor's List and Dean's Merit List at IUB.
- **2022** · Named to the Dean's Merit List at IUB.
- **Sep 2019** · Started my BSc at IUB on an Undergraduate Merit Scholarship.

## Research

### Adaptive molecular dynamics and policy selection
MSc thesis, [CMB@CU](https://cmbcu.github.io/), with Dr. Sira Sriswasdi. Can a molecular system's characteristics and sampling history tell us which adaptive-sampling policy to use? I compare policies under matched compute budgets on conformational coverage, ranking performance and cost, currently focusing on cold-start policy selection.

### AlphaFold2 ensembles vs molecular dynamics in GPCRs
A collaboration that began at [CompBio Asia 2026](https://www.umt.edu/comp-bio-asia/), with Benjamin R. Cummins and George Glidden-Handgis. We compare AlphaFold2 ensembles across eight MSA depths with molecular-dynamics trajectories for five human GPCRs, and find that MSA subsampling recovers selected motion features but not the full conformational distributions.
[`preprint`](#) [`code`](https://github.com/JoyitaF/gpcr-af2-md-ensembles) [`data`](https://doi.org/10.5281/zenodo.24592084)

### Elastic network dynamics of AI co-folded GPCR structures
With Benjamin R. Cummins and Christina G. Fragel. How precise do AI co-folded GPCR structures need to be to capture ligand-specific elastic network dynamics?
[`paper`](https://doi.org/10.3390/receptors5040032)

### Kidney CT image analysis
Undergraduate research at IUB with Dr. Saadia Binte Alam and Dr. Md. Rashedur Rahman: segmentation-guided detection and classification of kidney abnormalities in CT scans.
[`paper`](https://doi.org/10.1109/ICMLC63072.2024.10935113)

## Publications

1. **Faruk J.**, Cummins B. R., Glidden-Handgis G. *AlphaFold2 Recovers Selected Motion Features but Misses Conformational Distributions in Five GPCRs.* bioRxiv, 2026. [`preprint`](#) [`code`](https://github.com/JoyitaF/gpcr-af2-md-ensembles)
2. **Faruk J.** *AlphaFold2 Structural Ensembles and Multiple Sequence Alignments of Human GPCRs across Eight MSA Depths* (dataset). Zenodo, 2026. [`doi`](https://doi.org/10.5281/zenodo.24592084)
3. Cummins B. R., Fragel C. G., **Faruk J.** *On the Structural Precision Required for Ligand-Specific Elastic Network Dynamics of AI Co-Folded GPCR Structures.* Receptors 5(4), 32, 2026. [`paper`](https://doi.org/10.3390/receptors5040032)
4. **Faruk J.**, Alam S. B., Elma S. S. T., Wasi S., Rahman R., Kobashi S. *Kidney Abnormality Detection Using Segmentation-Guided Classification on Computed Tomography Images.* Proc. ICMLC, pp. 414–419, 2024. [`paper`](https://doi.org/10.1109/ICMLC63072.2024.10935113)

## Experience

- **Jan 2026 – now** · MSc, [Bioinformatics & Computational Biology](https://www.bioinfo.cuii.chula.ac.th/en/people/), Chulalongkorn University (target completion Aug 2027)
- **Dec 2026 – Aug 2027** · Graduate exchange student, Graduate School of Engineering, The University of Osaka. [OUICP](https://www.osaka-u.ac.jp/en/international/action/asean/osaka-university-international-certificate-program) in Advanced Industrial Biotechnology, supervised by Prof. Masahiro Kino-oka
- **Jun – Dec 2025** · Data Scientist, Research & Development, [SimpliSolve](https://simplisolve.us/) (remote; promoted from Junior Data Scientist)
- **Feb – Jun 2025** · Genomics Intern, Genereveal (remote)
- **2019 – 2024** · BSc, Computer Science (minor in Media and Communication), [Independent University, Bangladesh](https://iub.ac.bd/) ([graduate list, p. 115](https://iub.ac.bd/document/26th-convocation_graduate-list-compressed-68c546c1-ca7d-4d2b-be9f-6797902e5487.pdf#page=115))

## Honors

- **2027** · UOsaka ASEAN Campus Scholarship, The University of Osaka (final candidate, summer study abroad)
- **2026** · [Chula LINK Scholarship](https://www.chula.ac.th/en/news/298837/), Chulalongkorn University (full tuition and living stipend)
- **2026** · [CompBio Asia 2026](https://www.umt.edu/comp-bio-asia/) Workshop Scholarship, National University of Singapore (registration waiver and travel grant)
- **2024** · [First Place, Three-Minute Thesis](https://iub.ac.bd/news-and-events/news-archive/2024-March/65eff69acced99a73e7ae46a), CSE Annual Research Day, Independent University, Bangladesh
- **2019 – 2024** · Vice Chancellor's List (2024), Dean's Merit List (2022, 2024) and Undergraduate Merit Scholarship (2019–2022), Independent University, Bangladesh
