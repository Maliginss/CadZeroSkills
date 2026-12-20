# Step-by-step exercises for CadZero methods

This is a method library, not a catalog of finished models. Take all dimensions and positions from the current request, drawing, or the user's own source. Do not copy distinctive dimensions, names, screenshots, or source files from models studied during training. Use neutral CASE-… codes for public examples and disclose only the generalized method.

## Shared exercise loop

1. List the goal and essential result criteria; distinguish measured, specified, estimated, and unknown parameters.
2. Virtually decompose the object into CadZero primitives and interfaces. Count parts and repeated families, choose a common datum and scale, and plan the assembly order.
3. Build one verifiable blank first, then add Material-Hole cutters and repeated parts. Do not create layers unless the geometry requires a separate part.
4. Check geometry, interfaces, bounds, grouping, and applicable constraints. Conduct the independent CadZero view-from-the-outside review.
5. Review motion for the smallest relevant moving part. Separately review each printable part's contact, overhangs, thin areas and support access in reasonable orientations using the [printability review](printability-review.md). Record unavailable checks.
6. Record only confirmed results, failures, and lessons. Remove finished practice figures from the scene after recording them; keep only needed sources and current work.

## CASE-01 — plate with a repeated hole pattern

1. Define a flat Material-Material blank from measured length, width, and thickness.
2. Choose a shared hole datum and record count, diameters, centre coordinates, and whether each opening is through or blind.
3. Create one cylindrical cutter, verify its axis and depth, then duplicate it at the confirmed coordinates.
4. Check every opening and the remaining material, especially edge distance. Group only after checking that all cutters intersect the intended material.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: plate and hole walls.
<!-- /review-status -->

## CASE-02 — symmetric or repeated frame

1. Measure the outer contour, centre, mounting points, and functional boundaries.
2. Compare candidate arms or supports in a local coordinate frame using holes, channels, and bearing faces.
3. Build and verify one master element and its interfaces. Copy or mirror only nodes whose equality has been confirmed.
4. Do not round measured differences. Check each copy's coordinates and orientation before grouping.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: posts, cross members and contacts.
<!-- /review-status -->

## CASE-03 — housing or cover with cavities

1. Choose the simplest Material-Material blank that encloses the source shape.
2. Place the smallest sufficient set of Material-Hole cutters to form the measured cavities, slots, and recesses.
3. Align the blank and cutters to the source. Confirm that each cutter actually intersects the material to remove and does not cut a functional face.
4. Group and inspect polygons/boundaries when the tool is available; bounds and appearance alone do not verify CSG.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: housing, cavity floor and thin walls.
<!-- /review-status -->

## CASE-04 — mechanism with linear travel

1. Separate the fixed enclosure from the smallest rigid moving part or group.
2. Measure direction, travel, guides, and end stops. Check initial collisions against actual parts, not the empty interior of an enclosure.
3. Use Pull on the moving part and inspect several positions across the required travel.
4. Stop at a collision warning. Geometrically clear travel does not prove operation after printing.

<!-- review-status -->
**Motion** — unverified; inspect the moving part and travel limits.

**Printability** — unchecked. Compare orientations and support access for: guides and moving part.
<!-- /review-status -->

## CASE-05 — hinge or uncommon pendulum-like motion

1. Confirm that the source contains a hinge. Estimate the axis from two separated circular mating sections and check their alignment. Measure radial and axial clearances separately.
2. Select only the moving part or its smallest rigid subgroup. Do not rotate the whole scene or assembly.
3. For a pendulum-like mechanism, separate independently moving links into groups and check their paths and collisions individually.
4. Check several angles across the required travel, including the end positions. If edge selection is unavailable, an ungrouped part can be rotated around a measured world-space axis and point with the transform tool. Stop at a collision warning and restore the original pose. Record which angles were checked and whether continuous travel remains unverified. Printing and service life require separate testing.
5. If the moving subgroup cannot be rotated through MCP, a separately exported mesh can be reimported as a temporary test copy. Verify its position and scale, rotate only that copy, and remove it after recording the result. Mesh motion does not verify the original group's parametric history or prove clearance when its topology is invalid.

<!-- review-status -->
**Motion** — unverified; first check one part rotating about its axis.

**Printability** — unchecked. Compare orientations and support access for: lid, hinge lugs and pin.
<!-- /review-status -->

## CASE-06 — freeform profile and wrapping

1. Define the planar contour from points and measurements; close it only when the profile requires closure.
2. Choose the fill body, set height/thickness, and check that its surfaces match the source.
3. To wrap a detail around another object, select the source detail and target separately. For a group, preserve hierarchy and inspect every child mesh after deformation.
4. Before wrapping again, review the warning and recovery of the original geometry. Inspect polygons and bounds before and after; do not use deformation on precision fits without verification.
5. Save a test group containing a solid and a hole, load a copy, and ungroup it. Compare each profile's extrusion direction, world coordinates, dimensions, and role with the original. Stop if they differ and retain the original group.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: wrapped part and its thin regions.
<!-- /review-status -->

## CASE-07 — transition shape from sections

1. Measure sections only where boundaries, slope, or thickness actually change.
2. Build an outer Material-Material blank and subtract cavities or extra volumes with cutters.
3. For a fillet, measure tangent points and radius; do not assume concentric boundaries.
4. Check sections, critical boundaries, remaining thickness, and the mesh after grouping.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: transition surfaces and overhangs.
<!-- /review-status -->

## CASE-08 — flat part with through-hole contours

1. Measure the outer contour, thickness, and through-hole contours. Check that the holes lie strictly inside the outline and do not touch one another.
2. Create one flat Freeform Profile blank. Make a separate Material-Hole profile for each hole, using the same axis and extending beyond both faces.
3. Check alignment and group the blank with the cutters. Use ungrouping or operation history to check that the source parts remain available.
4. If mesh export is available, check closure, face orientation, degenerate triangles, and hole boundaries. Record an unavailable check. This specific method has not been verified for touching contours, blind holes, or tilted cutters. The grouping result depends on the editor version.
5. This flat part has no modeled motion. Review printability separately using contact, thin walls, and overhangs in the original and reasonable alternative orientations. Do not claim a successful print without evidence.

Before using a constant-thickness blank, compare sections near both faces and at mid-height. When contours or hole counts change, measure the transitions and add only the necessary recesses or cutters. A single section cannot establish the complete shape.

When comparing sections, record changes to the outer boundary and inner contours separately. Matching hole centres do not establish matching profiles through the depth.

For a repeated hole pattern, measure one opening and verify the centers and diameters of the other openings before copying the cutter. Check the resulting mesh for open edges after grouping. Matching dimensions alone do not establish mesh closure.

When triangulating multiple holes, inspect degenerate faces and junctions where a vertex lies inside a neighbouring edge. After any repair, recheck edge incidence, winding, and cap area. Retain the original boundaries for comparison.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: plate, webs and hole exits.
<!-- /review-status -->

## CASE-09 — screw lift with a through-bore

1. Decompose the lift into a base, supports, bored housing, screw, top pad and handle. Set the base plane and screw axis from the drawing.
2. Make the base and housing. Place the bore cutter on the screw axis so it extends beyond both housing faces. Group the housing with the cutter locally.
3. Build the screw and its core on the same axis. Match their lengths to the drawing and group them separately from the housing.
4. Place the pad at the screw end and attach the handle to the screw assembly. Join the supports to the base and housing at their measured contact faces.
5. Inspect both bore exits and the axial engagement length. Keep the screw separate if travel is to be checked. For a rotationally symmetric envelope, check boundaries and clearances.
6. Review the support feet, housing walls, pad and handle for print orientation and thin regions. A static assembly does not establish lifting capacity or thread engagement.

<!-- review-status -->
**Motion** — review axes and boundaries of bodies of revolution; operation is unverified.

**Printability** — unchecked. Compare orientations and support access for: housing, screw and channel access.
<!-- /review-status -->

## CASE-10 — rotary vise with a guided jaw

1. Identify the base, swivel disk, upper plate, guides, jaws, nut and screw. Record the swivel axis and the jaw travel direction.
2. Stack the base, disk and plate at their contact planes. Place the guides on either side of the screw channel.
3. Make the fixed and moving jaws separately. Cut the moving jaw and nut on the measured screw axis, checking both exits.
4. Assemble the screw and core as a separate unit. Place the nut supports and jaw faces from the common datum; verify screw height and guide contact.
5. Check jaw travel and disk rotation separately where the source establishes them. Stop on a collision warning and restore the starting pose.
6. Review the base, disk, jaws and guides individually for print contact, overhangs and thin walls. A visual thread does not establish a working vise.

<!-- review-status -->
**Motion** — unverified; inspect the moving part and travel limits.

**Printability** — unchecked. Compare orientations and support access for: jaws, guides and screw.
<!-- /review-status -->

## CASE-11 — C-clamp with a moving pad

1. Break the clamp into its frame, fixed jaw, bored upper jaw, screw, moving pad and cross handle. Measure the jaw opening and screw axis.
2. Form the frame from a base and upright. Place the fixed jaw on its contact face and cut the upper jaw with a through-cutter on the screw axis.
3. Group the upper jaw with its cutter first. Inspect the two bore openings before adding this subassembly to the frame.
4. Build the screw and core coaxially. Assemble the cross handle and place the pad at the screw end. Keep the screw and pad separate from the frame.
5. Check pad alignment and available axial travel. If the screw envelope is rotationally symmetric, measure its boundaries and clearance; check the handle path only when relevant.
6. Compare stable print faces of the frame, pad and handle. Inspect the frame throat and bore walls; load capacity and physical thread fit remain unverified.

<!-- review-status -->
**Motion** — unverified; inspect the moving part and travel limits.

**Printability** — unchecked. Compare orientations and support access for: frame, pad and handle.
<!-- /review-status -->

## CASE-12 — drum with a ratchet and pawl

1. Identify the base, cheeks, drum, shaft, ratchet wheel, pawl, pivot and crank. Establish the shaft and pawl axes independently.
2. Place the cheeks on the base. Cut each shaft bore locally and check the openings before grouping the frame.
3. Assemble the drum, flanges, shaft and wheel on the common axis. Place the pawl and pivot separately, then add the crank and handle.
4. Check wheel phase and the pawl contact face. Confirm that the pawl can clear the teeth within its measured travel.
5. Test the pawl and crank as separate moving parts if their geometry makes the paths relevant. Stop at collisions and restore the original positions. Record untested angles.
6. Review print orientation and support access for each printable part. A grouped silhouette does not prove tooth engagement, load capacity or printability.

<!-- review-status -->
**Motion** — unverified; first check one part rotating about its axis.

**Printability** — unchecked. Compare orientations and support access for: drum, pawl and pivot holes.
<!-- /review-status -->

## CASE-13 — display aircraft with landing gear

1. Establish the fuselage centreline and wing plane. Measure the nose, tail, wing span and attachment points from the source.
2. Make the fuselage and wing separately. Align their centre planes and check the contact faces from the front and above.
3. Add the tail surfaces at their measured angles. Check the side view and the overall envelope.
4. Build one gear strut and wheel. Copy only matching parts to the other mounting points, preserving any measured differences.
5. Check every wheel axis and ground contact. Rotate a strut only if the source shows a retracting joint; otherwise record the gear as fixed.
6. Review each printable part for bed contact, thin edges and potential supports. A display model does not establish aerodynamic or structural performance.

<!-- review-status -->
**Motion** — check only when a moving joint is established.

**Printability** — unchecked. Compare orientations and support access for: wing, struts and wheels.
<!-- /review-status -->

## CASE-14 — framed greenhouse with roof panels

1. Measure the base, post positions, roof ridge and eaves. Separate structural members from covering panels.
2. Build the base and one post. Copy matching posts at the measured spacing and add the upper rails.
3. Make one roof panel from its edge lengths and slope. Check the ridge and eave contact before copying or mirroring it.
4. Place the wall panels between the posts. Assign frame and panel materials before grouping; inspect child materials separately from the group colour.
5. Check both roof slopes, open edges and any actual door interface. Test a door only when the source establishes its hinge.
6. Review panels and frame members separately for stable print faces, thin sections and supports. Appearance does not establish material strength.

<!-- review-status -->
**Motion** — check only when a moving joint is established.

**Printability** — unchecked. Compare orientations and support access for: panels, posts and door joint.
<!-- /review-status -->

## CASE-15 — chair with arms and lower rails

1. Measure the seat, back, leg positions and arm support points. Establish the seat plane and floor plane.
2. Place the seat and one leg between the two planes. Copy legs only after checking their lengths and contact faces.
3. Add lower rails between the legs. Verify both ends of each rail and the clearances under the seat.
4. Place the back and arms from their attachment points. Check the side view for gaps and the top view for alignment.
5. Group the static parts and inspect the underside. Do not assign motion unless the source shows a moving joint.
6. Compare stable print orientations of the seat, back and legs. Inspect thin joints and support access; load capacity remains untested.

<!-- review-status -->
**Motion** — not applicable to the static representation.

**Printability** — unchecked. Compare orientations and support access for: seat, legs and rails.
<!-- /review-status -->

## CASE-16 — pipe manifold with repeated controls

1. Identify the main pipe, branch passages and control axes. Measure branch centres and distinguish visible hardware from actual internal channels.
2. Build the main positive pipe blank and branch bodies. Align the branch axes to the measured interfaces.
3. Cut the main bore and branch passages with local Material-Hole volumes. Check that the passages actually meet and that wall thickness remains.
4. Build one wheel and stem. Copy only where the control interfaces match; place each on its measured axis.
5. Inspect openings and connections in sections. Check a control's motion only if its nonsymmetric geometry affects clearance.
6. Review the pipe, branches and wheels separately for print orientation and support access. A static model does not establish flow or sealing.

<!-- review-status -->
**Motion** — review axes and boundaries of bodies of revolution; operation is unverified.

**Printability** — unchecked. Compare orientations and support access for: tube, branches and handwheels.
<!-- /review-status -->

## Passing criteria

An exercise passes when every essential requirement has direct measurement or suitable face-level visual evidence, no substantial unresolved mismatch remains, and limitations and unverified properties are stated. If the source or tool cannot support verification, mark the result blocked rather than assuming success.
