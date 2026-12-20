# CadZeroSkills: modeling practice

Additional step-by-step lessons are in [assembly practice](assembly-review-exercises.md).

## Purpose

Build editable, understandable assemblies from a complete virtual parts inventory. Before opening the scene, follow the [intensive parametric-portrait method](parametric-portrait.md) to calculate part families, quantity, dimensions, scale, placement, and reverse assembly order. Reveal only the scheduled instances, then group them from the smallest planned units upward. Each completed practice model is one named top-level group with at least eight material base parts; subtractive cutters are auxiliary forms and do not count toward that minimum. Use Front with the zoom widget for the overall review; other views are focused checks, after which return to Front with zoom. Camera and zoom change the view, not geometry. The catalog in [verified exercises](verified-exercises.md) turns the study models into step-by-step lessons; [verified practices](verified-practices.md) summarizes reusable workflows and common failure checks.

## Practice progression

### 1. Easy — L-shaped mounting bracket

**Skills:** cuboids and plates, repeated braces, exact placement, subtractive holes, and grouping.

1. List eight material parts: base plate, upright, two braces, and four mounting bosses. Add four subtractive cutters separately; they do not count toward the eight-part minimum. Use drawing dimensions or mark every estimate and its confidence before opening the scene.
2. Build and verify one brace and one boss, then duplicate them to the scheduled positions. Check brace endpoints against both plates and confirm the eight material-part count before grouping.
3. Make each cutter longer than its target plate, mark it as **Hole**, group it locally with the target, and check the opening from both sides before assembling the full bracket.
4. Verify the part count, named group, and bounds. Use Front with the zoom widget for the overall view; inspect joints and openings from the side or top, then return to Front with zoom. Do not infer open holes from cutter labels alone.

### 2. Medium — articulated desk lamp

**Skills:** multi-part assemblies, axes and pivots, repeated joints, hollow geometry, and controlled shape refinement.

1. Plan the base, arms, pivot parts, head, shade, and switch.
2. Calculate each arm centre between its joint centres, then set its orientation and inspect world-space bounds.
3. Build the shade cavity as a separate subtractive operation and inspect it from below.
4. Review each arm's geometric path around its explicitly defined pivot using only that arm or its smallest rigid subassembly. A static pose or path review does not prove that the joint operates freely.
5. Deform only non-critical surfaces after checking mesh density; keep pivot axes and mating faces unchanged.

### 3. Hard — bench vise

**Skills:** subassemblies, parallel guides, coaxial threaded parts, holes, nested grouping, and fit review.

1. Plan the fixed body, moving jaw, liners, two guides, screw, solid screw core, handle, and bore cutters.
2. Align the screw and its smaller solid core on one axis. Keep the core as material, not a hole.
3. Group each bore cutter locally with its target part, inspect the opening, then assemble the whole vise.
4. Check jaw alignment, guide spacing, screw position, part count, and views from front, side, and above.
5. Use **Pull** on the moving jaw to inspect its full guided travel and stop at any collision. This geometric check does not prove screw operation, clamping force, or strength; leave final functional tests to the user.

## Shared completion rules

- Limit each model's largest dimension, including moving parts, to 20% of the work-plane side. If needed, scale the full study model, offsets, cutters, and clearances by one factor; record the percentage in the name. Camera zoom and unit selection do not scale geometry.
- Keep no more than five finished top-level groups in a practice scene. After the fifth, record findings, clear the scene, and confirm it is empty.
- Before grouping, check the scheduled parts inventory, contacts, holes, orientation, materials, and repeated-part symmetry. After grouping, verify the top-level name, child count, dimensions, and overall Front view with zoom; use focused secondary views as needed and return to the overall view.
- Use the independent [moving-part motion review](rotation-review.md): measure solids of revolution without an axial spin test, use **Pull** for linear travel, and review the geometric path of asymmetric hinged parts by selecting only the moving part or its smallest rigid subassembly. Final functional mechanism tests remain at the user's discretion. Use the [printability review](printability-review.md) for an outside assessment. A CadZero view or bounding box alone does not establish printability, watertightness, or strength.
- Record what was actually observed, what failed, and what remains untested. Keep model project files out of the training notes.

## Criteria to advance

Move to a more complex model when you can:

- plan a parts inventory before building;
- duplicate repeated parts and verify their positions;
- align axes and contacts numerically;
- create and verify boolean holes;
- group an editable assembly without losing the source-part count;
- separate visual inspection, motion checks, printability review, and physical testing.

## Reusable deformation checklist

1. Keep bores, threads, guides, and contact faces outside the deformation zone.
2. Inspect mesh density; deformation moves existing vertices and does not add subdivisions.
3. Place the influence point, set its radius, and move it in small controlled steps.
4. Inspect the result from at least two views; use **Fix** to continue or **Revert** to return to the current baseline.
5. After exiting, verify the polygon result and dimensions. Do not treat deformation or estimated mass as a strength calculation.
