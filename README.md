# Palestra di Chimica

Browser-based exercises for general and organic chemistry students. The user interface is in Italian.

## Contents

- `index.html`: start page.
- `atomo.html`: atoms and periodic properties, in seven levels (282 exercises): particles and isotopes, quantum numbers, electron configurations, ions and unpaired electrons, periodic table, atomic and ionic radii, ionization energy, electron affinity and electronegativity.
- `lewis.html`: Lewis structures. Students pick elements from the periodic table, draw atoms, bonds, lone pairs and formal charges, and receive an automatic check, a VSEPR question and a 3D model.
- `nomenclatura.html`: inorganic nomenclature, in six levels of 30 exercises each, from name to formula and back: binary compounds and hydrides, oxides, hydroxides and hydrohalic acids, oxoacids, salts, mixed. Includes a periodic table of common oxidation numbers.
- `nomenclatura-organica.html`: organic nomenclature (IUPAC and common names in Italian), in six levels of 30 exercises each: five from structure to name, one from name to structure. Stereodescriptors here are limited to E/Z (see the stereochemistry module).
- `stereochimica.html`: stereochemistry in six levels of 30 exercises each: stereocentres, R/S, E/Z, R/S in Fischer projections, pairs of Fischer projections, from name to structure.
- `reazioni-organiche.html`: complete the organic reaction (find the product or the missing reagent), six groups of 30 exercises each.
- `reazioni.html`: balancing reactions, in five levels: molecular (21), ionic (21), guided redox with half-reactions (27), free-writing redox (the same 27), spontaneous direction from standard reduction potentials (27).
- `meccanismi.html`: organic reaction mechanisms, in six levels of 30 exercises each: recognising the mechanism, substitutions and eliminations, additions to alkenes and alkynes, aromatic substitution, carbonyl and acyl reactions, concepts. Curly arrows are not drawn by the student.
- `metaboliti.html`: primary and secondary metabolites (biomolecules) of interest in agriculture and biology, in nine levels of 30 exercises each: sugars (rings in Haworth projection), amino acids, lipids and nucleotides, terpenes and hormones, phenols and alkaloids, roles in plant and soil, chemical behaviour of sugars, amino acids and proteins, lipids, nucleic acids and heterocycles. Structures were checked against ChEBI (CC BY 4.0, https://www.ebi.ac.uk/chebi/) or generated from systematic names.
- `stechiometria.html`: stoichiometry, in six levels of 30 exercises each: moles, percent composition and fertiliser grades, mass calculations from equations, limiting reagent and yield, solutions, dilutions and mixing. Data and answers use at least three significant figures.
- `gas.html`: gases, in seven levels (145 exercises): gas laws, ideal gas equation, density and molar mass, gas mixtures, gas stoichiometry, diffusion, real gases and concepts.
- `soluzioni.html`: solutions and colligative properties, in seven levels (187 exercises): concentrations, dilutions and mixing, Henry's law, Raoult's law, boiling-point elevation and freezing-point depression, osmotic pressure, van 't Hoff factor.
- `termodinamica.html`: thermodynamics, in six levels of 30 exercises each: first law and calorimetry (sign convention ΔU = q − w), enthalpy and Hess's law, entropy, Gibbs free energy, ΔG and equilibrium, concepts. Tabulated values refer to 298 K and 1 bar and are meant for exercises, not as reference data.
- `cinetica.html`: chemical kinetics, in six levels of 30 exercises each: reaction rates, rate laws from initial rates, integrated rate laws (written as −d[A]/dt = k[A]^n), half-life, Arrhenius equation, concepts. Rate data are invented for the exercises.
- `equilibrio.html`: chemical equilibrium, in seven levels (245 exercises): equilibrium constant expressions, calculating K, reaction quotient, Kp and Kc, combining constants, equilibrium compositions, Le Chatelier's principle. Gases are treated with partial pressures in bar, solutes with molar concentrations. Some constants are approximate exercise values, not reference data.
- `solubilita.html`: solubility equilibria, in seven levels (188 exercises): solubility product expressions, solubility from Ksp and back, common-ion effect, precipitation, effect of pH and complex formation, selective precipitation. Ion hydrolysis and ion pairing are neglected, and Ksp values are textbook exercise values.
- `elettrochimica.html`: electrochemistry, in five levels of 30 exercises each: galvanic cells, ΔG° and K, Nernst equation (with the 0.059 factor at 25 °C), electrolysis, concepts. Redox balancing is in the reactions module. Potentials are textbook exercise values.
- `ph.html`: acids, bases and pH, in seven levels (226 exercises): Lewis acids and bases, conjugate pairs, pH and pOH, strong acids and bases, weak acids, weak bases, salts. pH is computed from the charge balance without approximations; answers are accepted within ±0.05 units.
- `tamponi.html`: buffer solutions, in six levels of 30 exercises each: recognising buffers, pH, additions of strong acid or base, preparation, buffer capacity, polyprotic systems. Answers are accepted within ±0.05 pH units.
- `titolazioni.html`: titrations, in six levels of 30 exercises each: concentration from the titrant volume, strong acids and bases, weak acids and bases, polyprotic systems, redox (cerimetry, permanganometry, iodometry), reading titration curves. Accepted errors: ±0.05 pH units, ±0.01 V.

## Conventions and limitations

- For species such as H2SO4, H3PO4 and H2SO3, both the expanded-octet and the charge-separated forms are accepted. For resonance hybrids, any one valid contributing structure is accepted.
- Redox reactions are balanced with the half-reaction method, in acidic or basic solution.
- Standard potentials refer to 25 °C, 1 M, 1 bar; they give the spontaneous direction, not the rate.
- Buffer pH values are computed from the charge balance using concentrations, not activities.
- Nomenclature answers accept traditional, Stock and, where usual, prefix names (in Italian).
- No data are collected or stored.

## Use

Publish the files with GitHub Pages (or any HTTPS server). Students can add the start page to their home screen; after the first visit it also works offline. There are no dependencies and no build step. The organic structures are SVG drawings generated beforehand with RDKit and embedded in the pages.

## Editing the exercises

Lewis exercises are in the `EXERCISES` array in `lewis.html`; reactions are in the `L1`, `L2`, `L3`, `E` and `L5` arrays in `reazioni.html`; stoichiometry exercises are built by the script in `stechiometria.html`, buffer exercises are built by the script in `tamponi.html`, titration exercises by the script in `titolazioni.html`, equilibrium exercises by the script in `equilibrio.html`, pH exercises by the script in `ph.html`, solubility exercises by the script in `solubilita.html`, atom exercises by the script in `atomo.html`, solution exercises by the script in `soluzioni.html`, gas exercises by the script in `gas.html`, thermodynamics exercises by the script in `termodinamica.html`, kinetics exercises by the script in `cinetica.html`, electrochemistry exercises by the script in `elettrochimica.html`. The organic pages are generated from lists of SMILES codes by scripts not included here.

## How to cite

Conte, P. *Palestra di Chimica* [Software]. Zenodo. https://doi.org/10.5281/zenodo.25689371

This DOI always resolves to the latest archived version.

## Author and licence

Prof. Pellegrino Conte, University of Palermo. Developed with the assistance of Claude (Anthropic). Copyright 2026 Pellegrino Conte.

Released under the [PolyForm Noncommercial License 1.0.0](LICENSE): use, modification and redistribution are allowed for noncommercial purposes only. Commercial use requires written permission from the author.

