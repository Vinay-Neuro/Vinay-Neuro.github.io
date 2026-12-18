---
title: "Tools I'm building"
description: "Small software experiments for building, inspecting, and exploring neuroscience models."
tools:
  - name: "SpikeNet Lab"
    category: "An open-source computational neuroscience tool"
    summary: "An interactive, graph-driven environment for building and analysing spiking neural networks. Sketch populations, synapses, inputs, and monitors, then run the network through Brian2."
    url: "https://github.com/Vinay-Neuro/spikenet-lab"
    image: "/images/spikenet-strasbourg.jpg"
    imageAlt: "Vinay presenting a recurrent excitatory-inhibitory network, with equations and a network diagram projected behind him."
    caption: "The Strasbourg summer-school project that planted the seed."
    motivation: |
      I became fascinated by the oscillatory dynamics that can emerge in recurrent networks: how excitation, inhibition, connectivity, and neural timescales shape population activity, even when individual neurons are relatively simple.

      I first encountered this during the 2026 summer school at the [University of Strasbourg](https://www.linkedin.com/school/universite-de-strasbourg/). Huge thanks to [Demian Battaglia](https://www.linkedin.com/in/demian-battaglia-b9b49114/) and all the organisers for making it possible.

      Near the end of the school, [Julie Muzzolon](https://www.linkedin.com/in/julie-muzzolon-977035217/), [Ebru E.](https://www.linkedin.com/in/ebru-erpay-073018401/en/), and I worked under [Jyotika Bahuguna](https://www.linkedin.com/in/jyotika-bahuguna-21475937/)'s supervision on a recurrent excitatory-inhibitory network using Brian2. We explored how population dynamics changed as we varied inhibitory strength, synaptic time constant, and adaptation.

      The phenomenon itself was well established. What was new to me was seeing it emerge from a model I could perturb and interrogate. We did not impose the oscillation: it arose from recurrent excitation and inhibition, stochastic external drive, and the timescales built into the model.
    howItWorks: |
      I kept thinking about that experiment, so I built SpikeNet Lab with Claude. Instead of repeatedly editing a Python script, I can sketch populations, connect them with synapses, add inputs and monitors, and run the network through Brian2.

      The graph becomes a simulation, and the generated Brian2 code stays visible. From there, I can inspect activity in time and frequency domains and explore how the results change across parameter sweeps. It has become a small computational laboratory for the questions I was already thinking about.
    perspective: |
      Computational neuroscience and clinical neurology are different ways of looking at the same nervous system. In the clinic, we encounter it through symptoms, examination, imaging, and electrophysiology; computational models let us ask what dynamics might arise from the interactions underneath those observations. As an aspiring neurologist, I want to keep both perspectives in view.
    caveat: "Spikenet Lab is an exploratory prototype, not a validated reference simulator. Brian2 is the simulation engine; this project adds the graph interface, validation, analysis, and experiment workflow."
---
