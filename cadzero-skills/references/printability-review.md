# Independent 3D printability review

Apply the [abbreviated CadZero view-from-outside checklist](cadzero-outside-review.md) to look for concrete reasons the geometry may fail required criteria. CadZero prepares a preliminary model and does not replace a slicer. Review geometry, not suitability for a printer profile; do not choose a printer profile, material, or nozzle. Do not claim actual support counts, toolpaths, or guaranteed print results without slicing.

## Review geometry without choosing a profile

A printer profile and material are not inputs to this review. Do not treat generic wall, clearance, or overhang limits as guarantees: record measured geometry, obvious thin areas, overhangs, bed-contact surfaces, and potential support locations. If the user has already supplied print conditions, record them as context, but do not select settings or present this geometry review as validation for a specific machine.

For each printable part or smallest rigid printable group, compare the supplied pose with sensible flipped and on-edge options. Check every option against the [CadZero checklist](cadzero-outside-review.md) and record pass/fail with observable evidence. Do not score or rank tradeoffs: potential support count is one criterion, not a reason to accept a pose that fails another required check. If the supplied pose fails but another passes, report that without changing the scene; the user can rotate the model before slicing if needed. If none pass, record the reason.

## Pass 1 — model in CadZero

1. Compare the parts inventory with the scene tree. Look for missing parts, unintended loose solids, accidental intersections, and thin projections.
2. Inspect front, side, top, and isometric views. Check bed contact, holes, cavities, mating faces, walls, and assembly clearances. For the source pose, inversion, and a suitable edge-on pose, compare the actual bed-contact patches. For a reproducible comparison, record the number of connected patches, each patch's area, centroids, and projected bounds: a single summed area hides whether the supports are separated. Do not infer contact area from the bounding box or apply a universal numeric threshold. These measurements describe contact geometry, not adhesion, bed stability, supports, or print outcome.
3. Check the worst geometric pose: assess linear hatch or carriage travel with **Pull** on the moving part, and a hinge arc by moving only the needed part or smallest rigid subassembly. For a solid of revolution, do not spin-test it; measure its profile and clearance boundaries. Geometry review does not prove mechanism operation; final tests are at the user's discretion.
4. Separate fit-critical dimensions from estimates. Fitting the workspace does not guarantee that the geometry will print; CadZero's review remains preliminary.

## Exported mesh and slicer — outside CadZero's preliminary review

Mesh export, slicer preview, and physical trials are later steps for the user or a separate task if requested. Those steps need a target printer profile, but do not ask for or select one while preparing the preliminary CadZero model. Geometry review does not validate toolpaths, shrinkage accuracy, or free movement of the printed mechanism.

## Verdict and evidence

Use one of these preliminary-review statuses:

- **Preliminary review passed:** geometry and orientations were checked in CadZero against the abbreviated CadZero checklist; actual toolpaths and printing were not checked.
- **Preliminary review failed:** a concrete geometric issue fails the skill criteria; record its evidence and reason.
- **Review blocked:** available data does not allow the geometry or pose to be judged; identify the missing source.

Do not present a preliminary verdict as a print guarantee. For each finding, record the visible evidence, severity, and next step. Do not treat CadZero’s estimated mass as a strength test.

## Short review record

Copy and complete this for each model. Mark unknown settings as “not specified” and checks you did not perform as “not checked.”

```text
Model / source / file / licence:
Printable parts or rigid groups:
Measured dimensions and critical surfaces:
Potential supports and access for removal:
Orientations compared for each part:
Abbreviated CadZero checks: pass / fail, evidence:
Findings — evidence / severity / next step:

Preliminary review status: passed / failed / blocked
Slicer and physical tests: not performed in this review
Unverified properties and reason:
```

## Thingiverse models

Before reviewing a model, record its page, author, file version, and the licence selected by the author in a private study log. Do not copy model-specific details into public CadZeroSkills CASE lessons. A free download does not automatically grant commercial use, modification, or republication rights. Check the licence and attribution for each model; Creative Commons explains licence restrictions and attribution in its [FAQ](https://creativecommons.org/faq/).
