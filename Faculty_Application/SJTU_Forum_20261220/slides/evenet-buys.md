---
layout: forum
part: 3
cols: 1.18fr 1fr
---

# Does pretraining help? Three tests

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

::left::

## The control: the same network, trained from scratch

## 1. A search with few signal events (simulation)

- $X\to YH\to b\bar b\,WW^*$, 121 mass points, 1,000–10,000 events each
- significance: **+20%** over a BDT, **+10%** over TabPFN (average)
- +50% over scratch, which loses to both

## 2. A signal absent from pretraining (simulation)

- exotic Higgs decay search: public dataset, published method
- sensitivity **1.4 → 4.1** against the published reference

## 3. Real collision data

- $\Upsilon\to\mu^+\mu^-$ in CMS open data, a rediscovery
- **7.6σ** pretrained, 1.5σ from scratch, 6.4σ in the published analysis

::right::

<figure style="--fig:190px"><img src="/evenet/ad_mass_distribution.svg" alt="Dimuon mass spectrum in CMS open data; the Upsilon peaks emerge as the selection on the model output tightens."><figcaption>Test 3: dimuon mass in CMS open data, tighter and tighter selection</figcaption></figure>
<ResonanceBars />

::message::

Pretraining helps most where **training data are scarce**, and a model pretrained on simulation **works on real data**

<!--
Does pretraining help? The control is always the same network trained from scratch. In each test we took a public dataset and a published method, and replaced only the model.

First, a search for a heavy resonance with 121 mass points and only a few thousand simulated signal events each. The pretrained model is 20 percent better than boosted decision trees and 10 percent better than TabPFN. Without pretraining the same network loses to both.

Second, a signal that does not appear anywhere in the pretraining sample, an exotic Higgs decay. The sensitivity goes from 1.4 with the published reference to 4.1.

Third, real data. In CMS open data we look for the Upsilon inside jets. Pretrained, the model reaches 7.6 sigma; from scratch 1.5; the published analysis 6.4. This is a rediscovery, and its value is that a model pretrained only on simulation works on real collisions.

The gain is largest where training data are scarce.
-->
