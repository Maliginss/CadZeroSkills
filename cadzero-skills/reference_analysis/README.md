# Dimension baseline

In the [record](../ai_workflows/model_record.json) log each source, variant, endpoints and units. Match views and convert to mm. Determine scale from one corresponding pair and check a second independent pair. Do not stretch axes independently. Record differences and source precision.

Retain both conflicting values. Check drawings, museum records and photographs of the correct variant. If unresolved, mark unknown and ask before dependent work. Use the [view comparison method](../references/reference-driven-modeling-workflow.md).

## Required review of third-party 3D models

1. Before blocking the silhouette, search for existing models of the same variant. Follow a collection link to an individual work. Choose a credited example with clear views. Record scale, purpose and available evidence. If none qualify, document the search and exclusions.
2. Match views against original photographs and drawings. Examine silhouette, joints, part boundaries and simplifications for printing or motion. Separate observations, hypotheses and verification steps. Renders alone cannot establish internal construction or disassembly.
3. Match measurement endpoints before converting scales. Require independent confirmation before treating replica dimensions as prototype dimensions. Investigate conflicting variants and sources. Reconstruct geometry independently for a from-scratch build.
4. Use third_party_review in the shared record. Add one entry per example in items with author, link, variant, scale, view, observation, primary-source check and decision. Pass disputed features to [visual review](../visual_critique/README.md). Set reviewed after analysis or no_match after a documented search. Status pending means the review is incomplete.
