# Stage two: study cases from open 3D repositories

This stage applies CadZero methods to more complex models from open repositories, including Thingiverse. The public CadZeroSkills package contains transferable methods and generalized exercises, not a model, its reconstruction, or a specific listing record. Use neutral identifiers such as CASE-UAV-01. Do not put model or author names, listing URLs, source filenames, distinctive dimensions, screenshots, or combinations of specifications that could identify a particular listing into the public package.

Keep the source page, author, licence, files, and measurements in a private study log. Before publishing derived files or a model-specific lesson, check rights and attribution separately. Anonymizing a method does not grant permission to copy source geometry, images, or files.

Count one complete printable object or kit as one model. Multiple STL files, repeated parts, and alternative versions do not increase the count. At least half of studied objects must be UAVs; vary the primary function of the rest. Do not count an unverified kit as complete.

Separate measurements from assumptions and record a pass / fail / blocked verdict with evidence. A published Make describes another user's printer and settings; it does not prove that your geometry is printable. CadZero prepares a preliminary model and does not replace a slicer: do not select a printer profile or claim a support count. For each printable part or genuinely rigid printable subgroup, compare its supplied pose with reasonable on-edge and flipped options. Check bed contact and stability, overhangs and potential supports, support-removal access, thin regions, functional faces, and layer direction against loads. Record pass/fail for each required criterion; do not average a failed criterion into a score. Do not rearrange the scene into a separate print layout.

## CASE-UAV-01 — repeated frame and motor interfaces

1. Establish the source axes and measure the complete frame outline, motor-mount centres, board holes, channels, base thickness, and localized height changes. Do not substitute the diagonal between motors for the full frame envelope.
2. Virtually decompose the model into base, arms, pads, supports, and cutouts. Write the part schedule and reverse assembly order before placing objects in the scene.
3. Build one master arm and mount. Compare functional interfaces and local contours of all candidates in the same local coordinate frame. Copy or mirror the master only after measurements confirm a match; preserve unexplained source differences.
4. Use Material-Material for the main blank and the smallest sufficient Material-Hole cutters for through-slots and cavities. Check actual cutter intersections and remaining wall thickness before grouping.
5. Verify every motor interface, mounting pattern, frame boundary, and assembly envelope. Matching meshes do not establish fit with real hardware or flight readiness.
6. Conduct an independent review and preliminary printability assessment for each printable part. Leave thrust, balance, strength, and flight tests to the user with a clear statement that geometric review does not validate them.

<!-- review-status -->
**Motion** — review axes and boundaries of bodies of revolution; operation is unverified.

**Printability** — unchecked. Compare orientations and support access for: frame, arms and mounting pads.
<!-- /review-status -->

## CASE-UAV-02 — frame with a separate cover

1. Measure the axes and registration of both meshes first. Apply a coordinate transform only after checking it against several distinctive faces; keep the source files unchanged as references.
2. Use sections to identify the thin base and localized raised features. Do not extend the maximum height across the entire part.
3. Reconstruct the cover separately: its blank, cavity, and openings have their own boundaries. Compare mating planes, fasteners, and clearances against the frame.
4. Do not assign a hinge or Pull motion to a cover unless the source establishes guided movement. Elastic retention, a removable cover, and a hinge are different mechanisms.
5. After grouping, inspect actual mating geometry and material left in narrow regions; bounds alone are insufficient.

<!-- review-status -->
**Motion** — check only when a moving joint is established.

**Printability** — unchecked. Compare orientations and support access for: frame, cover and thin edges.
<!-- /review-status -->

## CASE-UAV-03 — wing or asymmetric moving part

1. Preserve a faceted profile and its measured edge geometry unless measurements show it is wrong. Do not smooth faces merely to make the view look cleaner.
2. Identify the fixed part, moving part, axis or travel direction, and smallest rigid subgroup. Two shells or a visible edge do not prove that a hinge exists.
3. If motion is established, test only the moving part or its smallest rigid group. Use Pull for guided translation or an explicit verified hinge axis for rotation; check collisions at intermediate poses.
4. Separate geometric free travel from operation after printing. Scene clearance does not establish strength, layer adhesion, or hinge life.

<!-- review-status -->
**Motion** — check only when a moving joint is established.

**Printability** — unchecked. Compare orientations and support access for: wing, hinge and fixed support.
<!-- /review-status -->

## CASE-NON-UAV-01 — clamp mechanism from assembly and parts

1. Use both the STEP assembly and individual STL parts: the assembly helps reveal composition and initial poses; the STL files provide printable-part boundaries. Neither representation replaces the other.
2. Count the printable kit, hardware, and repeated instances separately. Identify the fixed base, guides, screw, and moving jaws from interfaces, not silhouette alone.
3. Measure travel and stops before grouping. Test motion on the smallest moving subgroup; do not move the whole clamp as one body.
4. Identify which elements are printed and which are purchased hardware. A static assembly does not establish full travel or a working screw pair.

<!-- review-status -->
**Motion** — unverified; inspect the moving part and travel limits.

**Printability** — unchecked. Compare orientations and support access for: housing, guides and clamping part.
<!-- /review-status -->

## CASE-NON-UAV-02 — transition or corner shape

1. Measure cross-sections and bearing faces where they change the outer boundary or inner cavity. Do not create a separate layer for every section without a geometric reason.
2. Build the outer volume with one or more Material-Material blanks and cavities with the smallest sufficient set of Material-Hole cutters.
3. For a tangent fillet, determine the radius and tangent points; do not replace it with a concentric contour unless measurements support that choice.
4. Check actual cutter/blank intersections, post-CSG boundaries, critical wall thickness, and functional planes. Bounds and appearance do not prove a watertight mesh.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: base, transitions and cavities.
<!-- /review-status -->

## CASE-NON-UAV-03 — door, hatch, or drawer

1. Separate the enclosure from its moving part; measure the guide or hinge line and check initial clearances first.
2. Use Pull on the moving part for guided linear travel; define a verified axis for a hinge. For a rare pendulum-like mechanism, review its smallest rigid subgroup and any independently moving links separately.
3. Check the full required travel and collision warnings. Do not move or rotate the blank simply because it is easier to select.
4. Geometric motion does not prove printed clearance, post-print assembly, or durability.

<!-- review-status -->
**Motion** — check only when a moving joint is established.

**Printability** — unchecked. Compare orientations and support access for: housing, door or guides.
<!-- /review-status -->

## CASE-UAV-04 — folding frame with separate moving parts

1. List the frame, each arm, hinge pins, stops and latches from the complete set. Keep separate files and assembly views in the same coordinate system.
2. Compare corresponding arms by their seats, channels and cross-sections. Create a master only for features shown to match; retain measured variants.
3. Measure a candidate pivot from two separated mating sections and check radial and axial clearances. Leave the axis unconfirmed when the evidence is insufficient.
4. Build the fixed frame and each rigid moving subgroup separately. Place the pivot and stops from measured interfaces.
5. Rotate only the moving subgroup through checked angles. Stop on a collision warning, restore the initial pose, and record untested travel. Review print orientation and support access for each printable part separately.

<!-- review-status -->
**Motion** — unverified; first check one part rotating about its axis.

**Printability** — unchecked. Compare orientations and support access for: frame, pins and folding parts.
<!-- /review-status -->

## CASE-UAV-05 — thin frame with repeated openings

1. Measure the outer contour and openings in sections near both faces and at mid-thickness. Mark which contours remain constant and which change.
2. Check the current Freeform Profile point limit against the contour at the required accuracy. Divide the blank only where necessary and record any unresolved transition.
3. Measure one opening and verify the corresponding centres, diameters and depths. Create a Material-Hole cutter extending beyond both faces for each confirmed through-hole.
4. Test a small representative coupon before the full frame. Group the blank and cutters, export the result if available, and inspect section contours and open edges.
5. Restore the full outline and local recesses only after the method is verified. Record incomplete geometry, potential supports and thin walls separately. Do not treat a successful group command as a closed mesh.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: frame, holes and webs.
<!-- /review-status -->

## CASE-NON-UAV-04 — nested parts with a print-in-place hinge

1. Separate the printable body and lid by connected geometry. Identify the fixed knuckles, moving knuckle, pin and stops from the source. Check the common axis in two sections.
2. Measure the body and lid envelopes, wall and floor thicknesses, and radial and axial gaps. Record where a gap closes or where a feature is uncertain.
3. Make the body from one Material-Material blank. Place a Material-Hole cavity cutter inside it, leaving the measured floor and walls. Add the fixed knuckles and cut their coaxial passages.
4. Make the lid as a separate blank and cavity. Add its moving knuckle and cut its passage. Add stops or a latch only where the source establishes them. Keep the two moving assemblies separate.
5. Before grouping, inspect each cutter's actual intersection. Check both exits of through-holes and the floor of blind cavities. Group each printable part separately, then check the remaining walls and the gap between the knuckles.
6. First rotate the lid or smallest rigid moving group around the measured axis. Check intermediate poses. Stop at a collision warning, record the angle and restore the initial pose. Discrete poses do not prove a continuous path.
7. Check exported meshes for open and non-manifold edges, winding conflicts and unexpected components. Treat touching faces separately from crossing surfaces. An open body or fragmented lid makes a clearance verdict provisional.
8. Review bed contact, overhangs and access to potential supports for each part in reasonable orientations. Printed clearance and hinge operation remain subject to the user's physical tests.

<!-- review-status -->
**Motion** — individual poses can be checked by rotation; full travel remains unverified.

**Printability** — unchecked. Compare orientations and support access for: body, lid and hinge lugs.
<!-- /review-status -->

## CASE-NON-UAV-05 — housing with several blind cavities

1. Measure the housing outline, back wall and divider planes. Compare each cavity's cross-sections near the opening and floor.
2. Make a Material-Material outer blank. For each cavity, make a Material-Hole cutter with the measured contour extending beyond the opening. Keep the floor at its measured depth.
3. Group the blank and cutters. Check each floor, the walls between cavities and mesh closure. Use a common depth only after measuring every floor.
4. Build the sliding parts separately. Compare dividers and grips before copying. Place the parts on their guides and check lateral and vertical clearances.
5. Use Pull to check each part at intermediate positions, then restore its pose. Stop and record the position if a collision occurs.
6. Review contact, overhangs, walls and support access for each printable part. Geometric travel does not establish operation after printing.

<!-- review-status -->
**Motion** — check each confirmed sliding part separately.

**Printability** — compare the housing and each part's orientations separately. Physical printing is unverified.
<!-- /review-status -->

## CASE-UAV-06 — repeated rotating parts and fitted pins

1. Count the complete assembly and separate its fixed body, asymmetric rotating parts and axial pins. Identify the common axis of each mating pair from two sections. Keep alternate file revisions separate.
2. Measure the bore and pin envelopes along the axis. For a circular pin, check its full profile, engagement depth and clearance without spinning it. Record the assumed seating planes when assembly mates are unavailable.
3. Make the fixed body as a Material-Material blank. Place the measured Material-Hole cutters on their axes, group the cutters, then group them with the blank. Keep each moving part and pin separately editable.
4. Copy a repeated part only after comparing its silhouette and mating surfaces. Rotate each copy about its measured axis into place. Check swept envelopes between neighboring parts.
5. First rotate one asymmetric part about its own axis in the editor, then restore its pose. A test in isolation does not establish clearance in the assembled mechanism. Check the mating interfaces and intermediate poses in the assembly separately.
6. Review bed contact and downward faces for each printable part in its source pose and plausible flipped or edge poses. Record the geometric evidence and unresolved support or strength questions. Check exported mesh closure after grouping.

<!-- review-status -->
**Motion** — an isolated asymmetric part was rotated and restored. Assembly fit is a sampled geometric estimate with assumed seating planes. Physical operation is unverified.

**Printability** — source meshes received a geometric orientation screen. Actual supports, fit after printing and strength remain unverified. A reconstructed assembly can be inspected with separate moving parts; inferred seating planes and untested full travel remain open.
<!-- /review-status -->

## Reconstructing a complete assembly

1. Establish the source units and datums. Identify every printable part and distinguish the assembly pose from the source print layout.
2. Build each fixed part from a positive blank and the necessary measured hole volumes. Group holes before subtracting them from the blank when useful. Preserve the editable children and separate moving parts.
3. For a changing profile, compare sections at the transitions. A single extrusion is sufficient only where its profile is constant. Use the available shaping tools or a measured loft when the boundaries change; record approximations and keep distinct openings separate.
4. Group the assembled parts under one named parent. Check part count, units, bounds and mating interfaces. Verify the resulting mesh for open edges, non-manifold edges, winding and degenerate facets, including after export.
5. Test only the relevant moving part. Restore its pose, set the finished assembly's Geo center, and verify that child placement is unchanged. Record the limits of any sampled motion or fit check.

The editor and a local reconstruction can differ in their available tools. State which operations were performed in the editor and which were generated externally. Successful import alone does not demonstrate that the current editor can regroup the same children.

### Multi-part print layouts

1. Count printable pieces from the source files and separate alternate revisions. Determine whether the layout shows printing positions or assembly positions.
2. Measure each outline and its openings in several sections. Use a constant extrusion only for a constant profile. Record any approximation where the profile changes.
3. Make each piece as a Material-Material blank with its own grouped Material-Hole cutters. Keep the pieces individually editable inside one named parent.
4. Arrange the pieces with clearances in the measured print layout. Check each piece's bounds, closure, winding and contact with the bed. Check assembly interfaces separately when their positions are known.
5. After restoring the tree, test regrouping and export as well as import. A successful command can still produce open edges. Mark unverified assembly positions and physical printing explicitly.
6. When checking binary STL, account for coordinate precision loss far from the scene origin. Check exported mesh closure and restore the original pose after any temporary check near the origin.

### Furniture with a drilled seat

1. Establish the seat and floor planes. Measure the leg, rail and back positions and their contact faces.
2. Build one leg and copy it only where dimensions match. Place the rails and back as separate parts. Check their ends for unintended overlap.
3. Build the seat blank. Place through-cutters beyond both faces of the seat, group them, then group with the blank. Keep the seat tree editable.
4. Group the finished seat with the frame. Check bounds and the exported seat mesh. Compare bed contact and support access for each part. Fasteners and loads require separate verification.

## Required independent review

Review every case against the [abbreviated CadZero view-from-the-outside checklist](cadzero-outside-review.md): requirements and evidence, silhouette and boundaries, interfaces, composition, bounds, holes, grouping, uncertainties, and printability. Count UAV share by complete objects or kits, not STLs, parts, or variants. Before publishing a package, check that the case does not expose a private study log, source files, or distinctive data from an identifiable model.
