---
title: "Bernstein and the membrane theory"
date: 2026-12-18
draft: false
url: /concepts/bernsteins-membrane-theory/
---

These are my working notes on how Bernstein connected membrane permeability, ion gradients and the electrical behaviour of nerve and muscle. I kept finding myself blending together three different things: the resting potential, the injury current, and the brief signal recorded when a nerve is stimulated. Writing out the history helped me keep them separate.

The short version I want to remember is that Bernstein used the ideas available in physical chemistry to explain a biological observation. His model was an important step, but it was not yet the modern account of an action potential.

## The ideas Bernstein inherited

### Traube and semipermeability

Before Bernstein, scientists had already investigated artificial semipermeable membranes.

Moritz Traube, particularly through his work in 1867, demonstrated that artificial membranes could allow certain substances to pass through while restricting others.

This established the physical concept of **selective permeability**.

A semipermeable membrane is a barrier that permits some substances to cross while preventing or restricting the passage of others.

This concept eventually became important in understanding biological membranes.

### Nernst and the link between concentration and voltage

Walther Nernst was a physical chemist working on electrochemical phenomena, rather than a physiologist studying neuronal membranes.

He investigated how differences in chemical concentrations influence electrical potentials at electrochemical interfaces.

For example, consider a metal electrode immersed in a solution containing ions of that metal.

Metal atoms can enter the solution as positively charged ions, leaving electrons behind. Conversely, ions in solution can gain electrons and deposit onto the electrode.

The balance between these opposing processes establishes an electrochemical potential.

Nernst developed a mathematical relationship between chemical concentration differences and electrical potential.

This became known as the **Nernst equation**.

Importantly, Nernst did not originally develop this equation to explain the resting membrane potential of neurons. His work belonged to electrochemistry.

However, its underlying thermodynamic principle could be applied to biological membranes if an ion was selectively allowed to cross a membrane.

This provided the mathematical foundation that Bernstein would later use.

### Ostwald's membrane idea

Ostwald made an important conceptual connection between membrane permeability and biological electrical activity.

In his 1890 work, *Elektrische Eigenschaften halbdurchlässiger Scheidewände* (Electrical Properties of Semipermeable Partitions), he reasoned that selective permeability could generate electrical potentials.

Consider a membrane that:

- Allows negatively charged ions to cross.
- Prevents positively charged ions from crossing.

If negative ions diffuse across the membrane, they leave positive charges behind.

This produces a separation of electrical charges across the membrane.

Eventually, electrical forces oppose further diffusion and an electrical potential develops.

Ostwald recognised that this physical mechanism might explain the electrical phenomena observed in muscles, nerves and electric fish.

Thus, he made an important conceptual contribution:

**Selective membrane permeability → Ion diffusion → Separation of electrical charges → Electrical potential.**

However, his work did not experimentally establish that living nerve and muscle membranes generated their electrical potentials through this mechanism.

He was applying physical chemistry and artificial membrane concepts to propose an explanation for biological electricity.

It is also important to distinguish Ostwald's contribution from the invention of semipermeability itself, which had earlier experimental foundations in the work of Traube and other investigators.

### Katz's measurements in muscle

Another important development was the measurement of ionic concentrations in muscle tissue and the surrounding plasma.

Katz's work in 1896 demonstrated that:

- Potassium (K⁺) was present at a much higher concentration inside muscle than in the surrounding plasma.
- Sodium (Na⁺) was more concentrated in the surrounding plasma than inside muscle.

This provided an important biological observation.

If biological membranes were selectively permeable to particular ions, these unequal concentrations could potentially generate an electrical potential.

This was particularly important for Bernstein's subsequent potassium-based explanation.

---

## Bernstein's proposal

Julius Bernstein (1839–1917) was a German physiologist and an experimental electrophysiologist.

In 1902, Bernstein brought these threads together in *Untersuchungen zur Thermodynamik der bioelektrischen Ströme* (Studies on the Thermodynamics of Bioelectric Currents). I find it useful to think of the theory as an application of an existing physical-chemical idea to nerve and muscle, rather than as one isolated discovery.

Bernstein brought together:

1. The concept of selective permeability associated with semipermeable membranes.
2. Nernst's mathematical relationship between ionic concentration differences and electrical potentials.
3. Existing experimental observations of unequal potassium and sodium distributions in muscle.
4. His own electrophysiological investigations of electrical currents in living tissues.

### The central hypothesis

Bernstein proposed that nerve and muscle fibres were surrounded by a membrane that was selectively permeable to potassium ions.

His model assumed that:

- Potassium concentration was high inside the cell.
- Potassium concentration was lower outside.
- Potassium could diffuse through the membrane.
- Large intracellular negatively charged components were relatively impermeable.

Consequently, potassium would tend to move outwards, leaving negatively charged components behind.

This separation of charges would establish an electrical potential across the membrane, with the inside negative relative to the outside.

This became the classical explanation of the resting membrane potential.

### How selective permeability could produce a resting potential

**Step 1: Potassium has a concentration gradient.**

Intracellular potassium concentration is higher than extracellular potassium concentration.

Therefore, potassium has a tendency to move out of the cell.

**Step 2: Potassium diffuses outwards.**

Because the membrane permits potassium to cross, some K⁺ ions move from the intracellular compartment towards the extracellular compartment.

**Step 3: Negative charges remain behind.**

Large negatively charged intracellular components cannot follow potassium across the membrane.

Consequently, the inside becomes relatively negative, while the outside becomes relatively positive.

**Step 4: An electrical force develops.**

As the inside becomes increasingly negative, it attracts positively charged potassium ions back towards the interior.

Two opposing forces now act on potassium:

- Chemical gradient: favours outward movement.
- Electrical gradient: favours inward movement.

**Step 5: Electrochemical equilibrium is reached.**

Eventually, the electrical force balances the chemical tendency of potassium to diffuse outwards.

There is no net movement of potassium across the membrane at equilibrium.

However, the electrical potential persists because a small separation of charge exists across the membrane.

This explains how a resting membrane potential can exist without requiring continuous net ion movement.

---

## The Nernst connection

Bernstein applied Nernst's thermodynamic relationship to biological membranes.

For a single positively charged ion, the equilibrium potential, defining membrane voltage as inside minus outside, is:

$$
E_{\mathrm{ion}}=\frac{RT}{zF}
\ln\left(\frac{[\mathrm{ion}]_o}{[\mathrm{ion}]_i}\right)
$$

For potassium:

$$
E_K=\frac{RT}{F}
\ln\left(\frac{[K^+]_o}{[K^+]_i}\right)
$$

Where:

- \(E_K\): Potassium equilibrium potential.
- \(R\): Universal gas constant.
- \(T\): Absolute temperature in Kelvin.
- \(F\): Faraday constant.
- \(z\): Ionic charge.
- \([K^+]_o\): Extracellular potassium concentration.
- \([K^+]_i\): Intracellular potassium concentration.

At 37°C, the equation can be simplified to:

$$
E_K=61.5\log_{10}
\left(\frac{[K^+]_o}{[K^+]_i}\right)
$$

Using illustrative neuronal concentrations:

$$
[K^+]_i=140\text{ mM}
$$

$$
[K^+]_o=4\text{ mM}
$$

Therefore:

$$
E_K=61.5\log_{10}\left(\frac{4}{140}\right)
$$

$$
\boxed{E_K\approx-95\text{ mV}}
$$

This means that if the membrane were permeable exclusively to potassium, the equilibrium potential would be approximately −95 mV.

In Bernstein's idealised model, the resting membrane potential was principally determined by potassium permeability and its concentration gradient. The important qualification for me is that this is a single-ion picture; a real membrane is not permeable only to potassium.

---

## What his experiments added

The model was not just an application of the Nernst equation. Bernstein had also done experimental work on electrical activity in nerve and muscle.

The rheotome is easier to understand on its own, so I made a separate note with a timing sketch: [what a rheotome actually measured](/concepts/bernsteins-rheotome/). The detail I want to keep in mind here is that it let Bernstein sample a fast nerve response repeatedly at different delays; it did not simply record the whole waveform in one go.

The rheotome also captured a polarity reversal in some recordings. Bernstein thought it might be an experimental artefact. In retrospect, this is a striking example of an observation arriving before the theory needed to make sense of it.

### The temperature experiments

Bernstein also investigated the relationship between temperature and the electrical properties of muscle.

He was particularly interested in the injury current.

Bernstein proposed that this current resulted from the disruption of a pre-existing electrical potential across the membrane.

If the potential was generated by an ionic concentration difference, the Nernst equation predicted that it should vary with absolute temperature, assuming the concentration ratio remained constant.

For a given ion:

$$
E\propto T
$$

Bernstein therefore designed an experiment to investigate whether the measured electrical phenomenon changed with temperature in the predicted manner.

#### The experiment, as I understand it

His experimental setup included:

- A muscle preparation immersed in oil inside a glass container.
- An electrode contacting the cut transverse surface.
- Another electrode contacting the intact longitudinal surface.
- A thermometer to measure the muscle temperature.
- A stirrer to maintain a uniform temperature throughout the preparation.

He measured the electrical response at different temperatures, approximately from −2°C to +36°C.

#### What the result could and could not show

He found that the measured electrical response increased approximately linearly with temperature.

The result was consistent with the temperature dependence predicted by the Nernst equation.

Bernstein used this observation to support his hypothesis that the electrical potential arose from an unequal distribution of ions across a selectively permeable membrane.

The methodological distinction matters: Bernstein measured an injury current and used it to infer a potential across the intact membrane. He was not directly measuring the voltage across an intact cell membrane with an intracellular electrode.

Therefore, his experiment supported the theory but did not independently prove every aspect of the proposed membrane mechanism.

---

## Where Bernstein's action-potential account falls short

Bernstein proposed that during excitation, the membrane temporarily lost its normal selective permeability to potassium.

Instead, it became much more permeable to ions generally.

The normal separation of charge was consequently reduced.

### At rest

The membrane was selectively permeable to potassium.

Potassium diffused outwards, leaving negative charges behind.

The inside became negative.

For example:

$$
V_m\approx-70\text{ mV}
$$

### During excitation

According to Bernstein:

1. The membrane lost its normal selectivity.
2. Ionic redistribution occurred.
3. The electrical potential difference was reduced.
4. The membrane potential approached zero.

$$
-70\text{ mV}\longrightarrow0\text{ mV}
$$

This was the classical explanation of the negative variation or action current in Bernstein's membrane theory.

### Propagation

Bernstein also proposed that the electrical disturbance propagated through local currents.

Imagine two adjacent regions of an axon.

Initially, both are at rest.

When one region is stimulated, its membrane potential decreases.

An electrical potential difference now exists between that region and the neighbouring resting region.

Local currents flow between the two regions, influencing the electrical state of the neighbouring membrane.

The next region becomes excited, and the process continues along the axon.

Thus, the electrical disturbance propagates along the nerve fibre.

---

## What later work changed

### The resting potential is not just potassium

Bernstein's idealised model assumed that potassium was the principal permeant ion.

In reality, neuronal membranes at rest are also permeable to sodium and other ions, although their relative permeabilities are different.

Potassium permeability is generally much greater than sodium permeability.

However, a small amount of sodium permeability can significantly influence the resting membrane potential.

Therefore, the actual resting membrane potential is generally not identical to the potassium equilibrium potential.

This led to a more complete mathematical description: the Goldman-Hodgkin-Katz equation.

### The action potential is not just a loss of selectivity

This was a particularly important limitation.

Bernstein proposed that excitation caused the membrane to lose its selective permeability and become more generally permeable to ions.

The potential consequently approached zero.

However, the actual neuronal action potential can go beyond zero and become positive relative to the outside.

This is called the **overshoot**.

Bernstein's original action potential mechanism could not explain this.

Interestingly, Bernstein's earlier rheotome experiments had actually detected an overshoot in nerve recordings, but he suspected an experimental junction potential and did not accept it as a genuine physiological feature.

The observation was effectively rediscovered by Hodgkin and Huxley in their later experiments using the squid giant axon.

They established the importance of sodium and potassium in generating the action potential.

---

## Nernst and Goldman–Hodgkin–Katz: the distinction I want to keep straight

### A. Nernst equation: The equilibrium potential of an individual ion

The Nernst equation calculates the equilibrium potential of a particular ion.

For example:

- Potassium equilibrium potential: approximately −95 mV.
- Sodium equilibrium potential: approximately +60 mV.

These values represent the membrane potentials at which the chemical and electrical forces acting on each individual ion balance.

### B. Goldman-Hodgkin-Katz (GHK) equation: The contribution of multiple ions

The real neuronal membrane is permeable to multiple ions.

Therefore, the actual resting membrane potential depends on:

- The concentrations of different ions.
- The relative permeability of the membrane to each ion.

The GHK voltage equation provides a more realistic description:

$$
V_m=\frac{RT}{F}\ln
\left(
\frac{
P_K[K^+]_o+P_{Na}[Na^+]_o+P_{Cl}[Cl^-]_i
}{
P_K[K^+]_i+P_{Na}[Na^+]_i+P_{Cl}[Cl^-]_o
}
\right)
$$

Here, \(P\) represents the relative permeability of the membrane to each ion.

Notice that the chloride concentrations appear in the opposite arrangement because chloride is negatively charged.

In a typical neuron:

- Potassium has the greatest relative permeability at rest.
- Sodium has a smaller but significant permeability.
- Chloride also contributes, depending on the cell.

Consequently, the resting membrane potential is often approximately −60 to −70 mV, rather than exactly the potassium equilibrium potential.

The historical progression was:

- **1889 – Nernst:** Mathematical relationship between ionic concentration gradients and electrical potential.
- **1902 – Bernstein:** Application of Nernst's thermodynamics to selective biological membranes.
- **1943 – Goldman:** Developed the constant-field treatment of membrane diffusion potentials.
- **1949 – Hodgkin and Katz:** Developed the familiar GHK voltage equation for multiple permeant ions.

An important mathematical relationship is that when the membrane is permeable to only one ion, the GHK equation reduces to the Nernst equation for that ion.

Thus, GHK generalises the Nernst relationship.

One final distinction: the Nernst equation describes electrochemical equilibrium for an individual ion, whereas GHK describes the voltage at which the combined ionic currents balance. Individual ions can still move across the membrane at this voltage.

### C. The sodium-potassium pump

The sodium-potassium ATPase maintains the concentration gradients required for normal neuronal electrical activity.

For every ATP molecule hydrolysed, it transports:

- 3 Na⁺ ions out of the cell.
- 2 K⁺ ions into the cell.

This maintains high intracellular potassium and high extracellular sodium concentrations.

The pump does not directly generate the rapid depolarisation and repolarisation phases of each action potential.

Instead, it maintains the ionic concentration gradients over time. The immediate resting potential and rapid action potential changes primarily reflect passive ion movements through membrane channels.

---

## A few later landmarks

The later experimental developments established why Bernstein's original explanation was incomplete.

### 1938 – Cole and Curtis

Demonstrated that membrane resistance decreases substantially during nerve excitation.

This supported the idea that membrane ionic conductance increases during electrical activity.

### 1939 – Hodgkin and Huxley

Using the giant axon of the squid and intracellular electrical measurements, they demonstrated that the action potential could exceed the resting potential and produce a positive overshoot.

This contradicted the classical Bernstein model.

### 1952 – Hodgkin and Huxley

Developed a quantitative mathematical model of the action potential based on changes in sodium and potassium conductances.

The modern explanation is:

**Depolarisation:**

Voltage-gated sodium channels open, allowing Na⁺ to enter the neuron.

The inside becomes increasingly positive.

**Repolarisation:**

Sodium channels become inactivated, while potassium conductance increases.

K⁺ moves out of the neuron, causing the membrane potential to become negative again.

**Hyperpolarisation:**

Potassium conductance remains elevated temporarily, allowing further K⁺ efflux.

The membrane becomes more negative than its original resting potential before returning towards baseline.

This is the fundamental mechanism underlying the modern understanding of neuronal action potentials.

---

## One naming trap: rheotome and rheobase

These two terms sound similar but refer to entirely different concepts.

### Rheotome

A rheotome is an experimental instrument used to investigate rapidly changing electrical currents.

Bernstein developed the differential rheotome in 1868.

It allowed researchers to sample brief electrical signals at precisely controlled delays and reconstruct their time course using repeated stimulation and a slow galvanometer.

Its main purpose was recording.

### Rheobase

Rheobase is a physiological measurement of electrical excitability.

It is the minimum current intensity theoretically required to excite a nerve or muscle when the stimulus is applied for a sufficiently long duration.

The concept was developed in the strength-duration studies of Louis Lapicque in the early twentieth century.

The strength-duration relationship describes how the minimum current required to trigger an action potential varies with stimulus duration.

For long stimulus durations, the threshold current approaches a minimum value: the rheobase.

### Chronaxie

Chronaxie is the minimum stimulus duration required to excite the tissue using a current twice the rheobase.

For example:

If rheobase = 2 mA,

$$
2\times\text{Rheobase}=4\text{ mA}
$$

If the minimum duration required at 4 mA is 0.5 ms:

$$
\text{Chronaxie}=0.5\text{ ms}
$$

Therefore:

- Rheotome = an instrument for recording rapid electrical activity.
- Rheobase = minimum threshold current for sufficiently long stimulation.
- Chronaxie = threshold duration at twice the rheobase current.

---

## My quick timeline

| Scientist | Year | Main contribution |
|---|---:|---|
| Moritz Traube | 1867 | Experimental foundations of artificial semipermeable membranes. |
| Walther Nernst | 1889 | Mathematical relationship between ionic concentration differences and electrical potentials. |
| Wilhelm Ostwald | 1890 | Proposed that selective permeability could generate electrical potentials and potentially explain biological electricity. |
| Katz | 1896 | Measurements demonstrating unequal potassium and sodium concentrations in muscle and surrounding plasma. |
| Julius Bernstein | 1868 | Developed the differential rheotome and characterised the time course and propagation of the negative variation. |
| Julius Bernstein | 1902 | Formulated the membrane theory of resting and action potentials, applying Nernst's thermodynamics to biological membranes. |
| David Goldman | 1943 | Developed the constant-field treatment of membrane diffusion potentials. |
| Hodgkin and Katz | 1949 | Developed the familiar GHK voltage equation. |
| Hodgkin and Huxley | 1952 | Established the quantitative ionic model of the action potential. |

### What was measured, and what was an interpretation?

| Concept | Historical status |
|---|---|
| Semipermeability of artificial membranes | Experimentally demonstrated before Bernstein. |
| Electrochemical relationship between ionic concentration and potential | Developed mathematically by Nernst. |
| Selective permeability generating electrical potentials | Proposed by Ostwald using physical-chemical reasoning. |
| Unequal K⁺ and Na⁺ concentrations in muscle | Experimentally measured by Katz. |
| Temperature dependence of the muscle injury current | Experimentally investigated by Bernstein. |
| Resting membrane potential generated by selective K⁺ permeability | Bernstein's mechanistic interpretation, supported by his experiments and earlier evidence. |
| Excitation caused by temporary loss of selective permeability | Bernstein's historical hypothesis. |
| Action potential generated by voltage-dependent sodium and potassium conductances | Established through later experiments and mathematical modelling. |

---

## What I take away

The part that has lasted is the link between ion gradients and selective permeability. Nernst supplied a way to calculate the equilibrium potential for one ion; Bernstein applied that thinking to biological membranes; later work showed how several ions and voltage-dependent conductances shape the signals we now call action potentials.

The short version I am carrying forward is:

**The electrical behaviour of neurons arises from the interaction between ion concentration gradients and the selective permeability of the cell membrane.**

That is the thread I want to keep hold of when I come back to membrane biophysics.

---

## Further reading

1. [Bechtel & Vagnino (2022) – Figuring out what is happening: the discovery of two electrophysiological phenomena.](https://link.springer.com/article/10.1007/s40656-022-00502-1) Particularly useful for understanding Bernstein's actual experiments, the injury current and the historical development of the membrane potential.

2. [Carmeliet (2019) – From Bernstein's rheotome to Neher-Sakmann's patch electrode.](https://pmc.ncbi.nlm.nih.gov/articles/PMC6316177/) A detailed historical account of electrophysiological instrumentation and the development of action potential measurements.

3. [Lombard (2014) – Once upon a time the cell membranes: 175 years of cell boundary research.](https://link.springer.com/article/10.1186/s13062-014-0032-7) Useful for understanding the broader history of semipermeable membranes and the development of membrane science.
