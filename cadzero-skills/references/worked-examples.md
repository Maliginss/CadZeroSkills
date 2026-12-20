# Reusable assembly patterns

These patterns show repeatable ways to work with primitives. Exact inventories and full step-by-step assignments are in the [exercise catalog](verified-exercises.md).

## Regular through-hole pattern

For the hole pattern in [exercise 1](verified-exercises.md), express the center locations as combinations of positions along two axes. Build one cutter, check its diameter, direction, and length, then duplicate it. Each cutter must extend beyond both material faces. After grouping, inspect the openings from the side and ends.

## Repeated rungs or crossbars

For the [ladder](verified-exercises.md), place the two side rails first, then build one rung and duplicate it at equal spacing. Count parts in the scene tree rather than from an overview screenshot: perspective and the transform gizmo can hide the middle of a row. Check that each rung end contacts its support.

## Coaxial spindle assembly

For the [lathe](verified-exercises.md), align the spindle, chuck, and workpiece along one axis. For coaxial cylinders, align the two transverse coordinates, then check position, full profile, and clearances along the axis. Because the spindle is a solid of revolution, it needs no axial spin test. If an asymmetric moving part's path matters for clearance, ungroup through the normal editor operation and check only that part or its smallest subassembly. This does not prove bearing or transmission operation.

## Hinged lid

In the [chest exercise](verified-exercises.md), first check that both hinge axes align and cross the seam between the body and lid. A previous check found a collision between the lid and hinges, so do not continue movement until the cause is corrected. After correction, review geometric clearance along the arc by selecting only the lid or smallest rigid subassembly; stop at any collision warning. This path review does not prove hinge operation.

## Nested grouping

If the editor allows finished groups to be combined, record the expected envelope and part inventory first. Compare both after the merge. If the bounds expand unexpectedly or the silhouette becomes irregular, stop and rebuild from the component inventory instead of adding more parts to that group.

## Materials and mass

Assign materials to positive parts before grouping when the editor cannot reliably select a child afterward. Check materials in the part properties; the shared selection color does not prove the material. If the editor warns about open geometry, do not report the mass estimate as exact.

## What a motion review proves

For a solid of revolution, record its profile, boundaries, centreline, and clearances; do not perform an axial spin test. For a geometric path review of an asymmetric part, record its axis, pivot, starting pose, range, and collisions. A CAD path shows only clearance in the poses checked. Review transmission, friction, strength, and printability separately using the [moving-part motion review](rotation-review.md) and [printability review](printability-review.md); leave final functional tests to the user with a warning about these limits.
## Radial hub and repeated blades

1. Measure the hub axis, blade attachment and guard clearance. Create the hub and one blade in a local coordinate frame.
2. Verify blade shape and attachment before copying it at the measured angular spacing. Keep the guard and hub separate from moving blades.
3. Check each blade's clearance. A rotationally symmetric hub needs boundary measurements; check an asymmetric blade's motion only when its path matters.

## Guided feed and coaxial spindle

1. Place the base and column, then locate the table and head from their mating faces.
2. Align the spindle, chuck and tool on one axis. Check axial limits and diameters separately.
3. Cut a table opening in a local group so the cutter cannot remove material from the base. Check both exits.
4. If feed travel is required, move only the guided part through the measured range. Record unverified clearances and stop on collision.

## Drum and crank

1. Locate the two supports and establish their common shaft axis. Build the drum, flanges, shaft and bushings from the measured interfaces.
2. Attach the crank and handle as a separate rigid subgroup. Check axial clearance between flanges and supports.
3. For a ratchet, identify the pawl, pivot and stop before assigning motion. Check only the moving subgroup and record any interference.

## Platform and wheel axles

1. Build the platform and locate the axle supports from their contact faces.
2. Cut paired holes along the measured common axis. Verify that both openings belong to the supports and retain enough wall.
3. Place axles and wheels as separate parts. Measure radial and axial clearances; test rotation only for asymmetric geometry when needed.

## Balanced beam and suspended pans

1. Establish the pivot and measure both lever arms from that datum.
2. Build the beam, supports and suspension points. Copy a pan only after checking its mating interface.
3. Check alignment and clearances at the pivot. Rotate only the beam or the relevant suspended subgroup; geometry alone does not establish balance under load.

## Screw-driven clamp or vice

1. Build the fixed body, moving jaw and guides as separate parts. Locate guide bores and the screw axis from the same datum.
2. Create the bores as local cutters and group each with its intended body. Add the screw and its core as positive material where required.
3. Check guide clearance, jaw alignment and the measured travel. Test the moving jaw separately; a static screw model does not verify thread engagement.

## Door or drawer in a cabinet

1. Assemble the sides, top, bottom and back. Check face contacts and place shelves within the enclosure.
2. Measure the door hinge axis or drawer guides and clearance. Keep the moving part separate from the carcass.
3. Rotate the door or pull the drawer through checked positions. Stop on collision and restore the initial pose. Inspect hinges and stops independently.

## Seat or tabletop with supports

1. Set the underside plane of the top and the supporting plane of the feet. Place one leg between these planes.
2. Copy the leg only when the measured supports match. Add rails between mating faces, checking contact rather than apparent overlap.
3. Check the underside and overall bounds from front and top views. Appearance and contact do not establish load capacity.

## Hollow body with a side passage

1. Build the positive housing and place the inner cutter to leave the measured end wall.
2. Add the side boss and a cutter that crosses both the boss and the inner cavity. Group cutters only with the intended bodies.
3. Inspect the passage from both openings or in sections. Keep the rod and piston separate, and check travel only after their clearances are established.
4. If export is available, check mesh boundaries and closure separately from sampled points inside and outside the passage. Grouping by cutter purpose does not guarantee removal of internal surfaces.

## Articulated links and a head

1. Set the joint centres first. Place each link between consecutive centres using its measured length and orientation.
2. Build the head or shade with a separate cavity cutter when needed. Check connection faces and each link's orientation from two views.
3. Test one moving link or rigid subgroup at a time about its verified axis. Stop on collision; a connected silhouette does not prove a functioning joint.

For all examples, follow the [step-by-step exercises](verified-exercises.md) and review printability separately. These methods describe geometry; use dimensions from the current source and record checks that remain open.

## Braced frame or mounting angle

1. Establish the base and upright contact planes. Place the two plates so their mating faces meet.
2. Measure the triangular brace and copy it only after checking the opposite position. Cut mounting holes in the intended plate group.
3. Check both faces of each hole and the brace contacts. Record unresolved intersections before grouping the whole frame.

## Open gear housing

1. Place the shaft axes and measure the bearing faces. Build each gear and shaft separately.
2. Set the centre distance and tooth phase from the actual gear parameters. Check the mating region from the front and side.
3. Add the housing without hiding the interface needed for inspection. Check rotation only where asymmetric geometry affects clearance; do not infer working engagement from a static view.

## Shelving or a slatted frame

1. Set the upright positions and the planes of the shelves or beams. Build one upright and one crosspiece.
2. Copy measured repeated pieces at the recorded spacing. Add braces or rails between their intended contact faces.
3. Inspect the frame from two directions. Count the parts in the group and check the contact at both ends of each crosspiece.

## Sloped panels

1. Measure the two endpoint planes or the ridge and eave positions. Derive each panel's length and orientation from those points.
2. Place one panel and check its edges against the supports. Copy or mirror only after confirming the opposite slope.
3. Inspect the ridge, lower edges and material assignments. Transparent material settings may not be visible in the grouped preview.

## Repeated wheels or handwheels

1. Locate the shared shaft or pipe axis and measure the axial positions of each wheel.
2. Create one wheel and its bore. Copy it only where the measured interface agrees, then align each centre to the axis.
3. Check end clearances and passages separately. Symmetric rotation can be assessed by boundaries; inspect asymmetric handles only where their sweep matters.

## Nested cut groups

1. Assign each cutter to the body it modifies. Group a body with its own cutters before adding unrelated parts.
2. Record the expected child count, material and bounds. After grouping, inspect the hierarchy and both ends of each through-opening.
3. If a nested group changes size or loses a cut, return to its source parts. Check world transforms and reassemble only the affected group.

## Sleeve or flanged tube

1. Build the outer cylinder and, if required, its flange on the measured axis.
2. Extend the inner cutter past both ends. Group it with the tube and inspect both openings.
3. Check flange contact, wall thickness and axial limits separately.

## Threaded shaft and core

1. Set the thread diameter, pitch and length from the source. Add the positive core inside the thread when needed.
2. Align both axes and axial limits before grouping. Check that the core does not protrude beyond the ends.
3. Treat the symmetric envelope with boundary measurements. Verify a mating thread separately if its engagement matters.

## Cross handle

1. Build one shaft and its two end grips. Check their contacts and group this half.
2. Copy the group, rotate it about the shared centre by the measured angle, and align both centres.
3. Check the end grips and overall bounds from two views.

## Tilted device stand

1. Place the base and front stop from their contact faces. Set the rear panel angle from the requested support geometry.
2. Check the panel's lower contact and usable support area from the side. If a hinge is required, measure its axis and clearances first.
3. Test only the moving panel when motion is supported by the source. Record unknown device dimensions and fit.
