---
title: "What a rheotome actually measured"
date: 2026-12-18
draft: false
---

When I was reading about Bernstein's membrane theory, I had to stop and check what the **differential rheotome** actually did. The short answer: it let an experimenter take repeated, brief samples of a nerve's electrical response at chosen delays after stimulation. It was a way to study a signal too fast for the galvanometers of the time to follow directly.

## The timing idea

A nerve is stimulated, and the recording circuit is connected a little later for a very short interval. The same stimulus is repeated. On the next pass, the delay is shifted; after enough repetitions, the separate samples can be arranged into a rough time course.

The rotating mechanism provided the timing. If a recording contact is a fraction of a turn beyond the stimulating contact, its delay is the same fraction of the wheel's rotation time:

$$
\text{delay}=\frac{\text{angle}}{360^\circ}\times\frac{1000}{\text{revolutions per second}}\ \text{ms}
$$

The nerve adds another delay: the impulse has to travel from the stimulating site to the recording site. In a simple model, that is distance divided by conduction velocity. Change the electrode distance or the wheel timing, and the part of the response being sampled changes too.

{{< rheotome-simulation >}}

This sketch is only a way to make the timing easier to picture. It is not a reconstruction of Bernstein's exact apparatus or the original galvanometer circuit. In particular, the plotted waveform is illustrative, not a measured trace.

## What I want to remember

- The rheotome is an **instrument for sampling a fast electrical event**; rheobase is a **threshold-current measure**. Similar names, different ideas.
- Repeating the stimulus is what lets a slow recording system build up a picture of a fast response. The method depends on the response being reproducible from trial to trial.
- Bernstein used the rheotome to study the brief **negative variation** in nerve. His recordings also included a polarity reversal that he did not interpret as a real feature of the nerve response.
- In my membrane-theory note, the rheotome belongs to the experimental story; it is not itself the explanation for how a resting potential is generated.

The HTML/JavaScript idea for the interactive sketch is adapted from a Google AI-generated prototype supplied by Vinay. The supplied snippet ended partway through its nerve-drawing function, so this is a self-contained rewrite rather than a verbatim copy.

I also corrected one timing mismatch in that prototype: at 10 revolutions per second, a 45° offset is **12.5 ms**, not 1.25 ms. A 1.25 ms delay corresponds to a 4.5° offset.

## Reading

- [Carmeliet (2019), “From Bernstein's rheotome to Neher-Sakmann's patch electrode”](https://pmc.ncbi.nlm.nih.gov/articles/PMC6316177/).
- [Bechtel & Vagnino (2022), “Figuring out what is happening: the discovery of two electrophysiological phenomena”](https://link.springer.com/article/10.1007/s40656-022-00502-1).
