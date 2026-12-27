---
layout: archive
title: "Open Source"
permalink: /opensource/
author_profile: true
---

{% include base_path %}

<h2 class="sec-tab"><span>Latex Templates</span></h2>

Check out Kyle Butts Latex <a href="https://github.com/kylebutts/latex-templates" target="_blank">templates</a>.






<div style="margin-top: 3em;"></div>
<h2 class="sec-tab"><span>SNDS Extraction Code</span></h2>

<h3 class="sub-title">French Health Data Hub (SNDS)</h3>

The French National Health Database (<a href="https://www.snds.gouv.fr/SNDS/Qu-est-ce-que-le-SNDS" target="_blank">SNDS</a>) provides exceptionally detailed and exhaustive data on the healthcare consumption of the entire French population. For each individual, it is possible to track all health-related consumption, with precise dates and places of care. The SNDS brings together two main databases:

1. **Community care** (**DCIR**) includes reimbursed physician visits, drug prescriptions, medical imaging, and laboratory analyses.
2. **Hospital care** (**PMSI**) covers three main types of care:
   - **Hospitalizations** and **acute care** (**MCO**) include short hospital stays, with diagnoses and procedures, as well as outpatient and emergency department visits.
   - **Rehabilitation care** (**SSR**) includes stays for post-acute care and rehabilitation, for example after surgery or a stroke.
   - **Home care** (**HAD**) includes hospital-level care delivered at the patient's home, such as palliative care or complex wound care.
{: .num-bubbles}

<h3 class="sub-title">Access</h3>

Access to the data requires **authorization** from national authorities (<a href="https://www.health-data-hub.fr/starter-kit" target="_blank">CESREES and CNIL</a>) or permanent access granted to academic laboratories. For international researchers, since obtaining authorization can be difficult in practice, research is generally conducted in partnership with local researchers. You can find the list of CNRS laboratories <a href="https://annuaire.cnrs.fr/index" target="_blank">here</a>.

<h3 class="sub-title">Code</h3>

A <a href="https://github.com/shervinkarimi/snds_extraction" target="_blank">GitHub repository</a> (in French) gathers information on the SNDS and its different databases, along with extraction code. Some of this code is shown below.

{% include snds-tabs.html %}
