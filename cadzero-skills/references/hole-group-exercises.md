# Blank and grouped cutters — practice

These five original practice designs exercise a positive blank and a reusable group of Material-Hole cutters. They are static objects. Dimensions are millimetres, X/Z define the profile and Y is height. The coordinates below are local to the blank centre in X/Z. They describe the practice designs only.

## Common sequence

1. Plan the complete outline, all cutters and the minimum remaining walls before creating geometry. Keep the model within the working area.
2. Create the positive blank with Freeform Profile, starting at Y=0. Create each cutter with Material-Hole enabled. A through cutter must extend beyond both faces. A blind cutter starts at the measured floor.
3. Check each cutter’s Y position and group all cutters with the blank. If the editor supports a separate cutter group, it can be grouped first and then applied to the blank. If grouping holes alone is rejected, group them directly with the blank. The result should be one editable top-level group.
4. Check the group tree, outside bounds, each opening and any floor. Export the selected result for independent edge, winding, component and volume checks when available. Ungroup and regroup a test copy, then repeat the mesh checks. Matching volume alone does not establish closure.
5. Review each printable result independently. Compare the broad bottom, the reversed face and an edge-on pose. Record contact patches and overhangs. Keep the scene pose unchanged. These checks do not prove physical printing or slicer support paths.

For a mixed group marked as a hole, subtract its resulting shape while preserving its internal cavities. After a JSON reload, check volume, bounds and disassembly. If a nested cut produces the wrong shape, preserve the original tree and use the verified direct grouping where it gives the same result.

For separate blind cuts, measure each floor from its own entry face. Through cuts open on both faces. When cuts enter opposite faces or have different depths, check both faces, every floor and the material left between them. The direct profile method applies only to disjoint contours inside one axial blank. Touching or overlapping contours and fully enclosed cuts need another method and independent mesh checks.

An end face aligned exactly with the blank can still define an opening. A cutter that only touches the blank at its end removes no material. Check the actual overlap before judging the result.

## CASE-BLANK-01 — compartment tray

1. Make a 112 × 70 × 10 blank with 4 mm clipped corners.
2. Make eight 18 × 22 cutters with 2 mm clipped corners. Place their centres at X = −36, −12, 12, 36 and Z = −15, 15.
3. Give the cutters 8 mm height and place their bottoms at Y=3. Group them with the blank. The floor is 3 mm and the pocket depth is 7 mm.
4. Check all eight floors and the 6 mm minimum internal divider. The exported mesh had one component and no open or non-manifold edges, winding conflicts or degenerate triangles. Bottom-down contact was 7,808 mm². The reverse pose leaves pocket ceilings facing down; edge poses introduce overhangs.

## CASE-BLANK-02 — repeated-hole template

1. Make a 128 × 56 × 4 blank with 3 mm clipped corners.
2. Place eight 16-sided, 5 mm diameter cutters at X = −48, −16, 16, 48 and Z = −16, 16.
3. Use 6 mm cutter height with the bottom at Y=−1. Group the blank with all cutters. Check both exits and the 32 mm pitch.
4. The exported mesh passed the edge and volume checks. Both broad faces had approximately 6,997 mm² contact and no downward area beyond 45°. Edge-on positions had much smaller contact and potential overhangs.

## CASE-BLANK-03 — four-lobe decorative panel

1. Draw a symmetric outline using this first-quadrant X/Z chain: (14,0), (20,12), (25,17), (32,13), (40,12), (48,15), (54,21), (56,29), (53,37), (47,43), (38,46), (29,43), (23,37), (20,28), (17,21), (12,15), (0,12). Reflect across both axes and extrude 7 mm.
2. Add four 24-sided 20 mm diameter openings centred at (±38, ±28). Add three 3 × 11 clipped-corner slots centred at X = −8, 0, 8 and Z=0, with 0.6 mm corner clips.
3. Use 9 mm cutters with their bottoms at Y=−1. Group the blank with the seven cutters. Check the symmetry and the remaining rim.
4. The mesh passed edge and volume checks. The broad faces each contact about 3,555 mm². Edge-on poses have no planar contact at the extreme tips and introduce overhangs.

## CASE-BLANK-04 — swept decorative stencil

1. Draw the right half of the outline in order: (0,54), (5,45), (7,20), (55,0), (56,−8), (8,1), (5,−36), (20,−44), (20,−50), (0,−45). Reflect across X=0 and extrude 6 mm.
2. Place three 2.8 × 5 slots, with 0.6 mm corner clips, at X=0 and Z=18, 27, 36. Add two four-point wing openings on each side. The right-side polygons are (18,3), (18,10), (30,5), (30,1) and (35,−1), (35,3.8), (47,0.1), (47,−3). Mirror them on the left.
3. Use 8 mm cutters with the bottoms at Y=−1. Group the blank with all seven cutters. Inspect the narrow wing rims.
4. The first export contained two collinear triangles. After the triangulation correction, the new export passed the edge and volume checks. Broad faces each contact about 2,451 mm²; edge-on poses have no planar contact at the extreme tips.

## CASE-BLANK-05 — six-lobe decorative panel

1. Make a 96-vertex outline from r = 34 + 20 cos(6θ), sampling θ every 3.75°. Use X=r cos θ and Z=r sin θ. Extrude 7 mm.
2. Place six 16-sided, 12 mm diameter openings on a 39 mm radius circle at 60° intervals. Add a central regular hexagonal opening of radius 8 mm.
3. Use 9 mm cutters with their bottoms at Y=−1. Group the blank with the seven cutters. Check every rim and the central opening.
4. The mesh passed edge and volume checks. Broad faces each contact about 3,382 mm². The thinnest planned outer rim is about 2.26 mm; review it for the intended use. Edge-on poses lack planar contact at the extreme tips.

## Mixed-depth cuts and nested groups

1. Make one positive blank. Position separate cutters for through openings and blind pockets. Extend through cutters past both faces. Keep a blind cutter's floor at the measured depth.
2. Group cutters, then group that cutter set with the blank. Keep the editable children. For a cutter that itself contains an island, mark the whole mixed group as a hole.
3. Check both ends, pocket floors, edge incidence, winding, connected components and volume. Save and reopen a copy of the project, ungroup and regroup, then repeat the checks. Coincident faces and very small triangles can expose rounding problems.
4. Compare print orientations separately. Record contact area and downward faces, and inspect thin walls and support access. A closed mesh alone does not establish printability.

For a read-only check, use `scene_summary` to identify the object, then call `inspect_object_mesh` with its exact ID and name. Set `rebuild=true` to check a detached reconstruction of the editable tree. Review the root and every reported cut for open edges, winding, connected components and volume. The tool does not check self-intersections or physical printability. If unavailable, report the limitation and inspect the geometry by another available method.

## Final efficiency report

Record actual start-to-save time and the operations performed. Estimate the time with relevant Pro tools only when a defensible comparison exists. Report the estimated percentage reduction as (T_fact − T_pro) / T_fact × 100 and label it as an estimate. If timing is unavailable, state that explicitly.
