# Assembly practice

These are independent teaching examples with illustrative dimensions. Use the actual drawing for a real project. Measure before copying, and keep source-specific data in the private study log.

## CASE-ASSEMBLY-01 — repeated moving units

1. List the frame, supports, pins and moving pieces. For a practice layout, place four pin axes at the corners of a 60 × 40 mm rectangle.
2. Make a frame blank and subtract the measured openings with Material-Hole cutters. Verify one seat and its depth.
3. Make one pin and one asymmetric moving piece. Check their local axes and clearances. Duplicate only where the seats match.
4. Group the frame and cutters, then group the finished assembly. Rotate one moving piece about its own axis first, with the fixed parts visible. Stop at a collision warning.
5. Review the frame, pins and moving pieces separately for contact patches, thin features and possible overhangs. Apply Geo center to the finished group.

## CASE-ASSEMBLY-02 — cabinet with sliding parts

1. Measure the cabinet envelope, openings, wall thickness and drawer fronts. Make a positive shell blank and cut the openings to their required depths.
2. Construct a drawer blank with its cavity and front. Add the handle as a separate positive part before grouping. Copy only matching drawers.
3. Position the drawers from the opening datums. Group each drawer separately, then group the cabinet and drawers as an assembly.
4. Use Pull on one drawer along its guide. Check several positions and the intended travel limit. Record any contact or collision.
5. Compare broad-face, inverted and suitable edge poses for each printable part. Record the observed contact and overhangs, then apply Geo center to the assembly.

[Dimensioned example](drawer-cabinet-practice.md).

## CASE-ASSEMBLY-03 — continuous frame with transitions

1. Measure the outer contour, thickness changes, hole positions and the boundaries of each transition. Use sections to clarify the shape.
2. Where the source supports it, decompose the blank into arm and end regions. Overlap adjacent regions slightly inside the measured outline and verify the union against the original boundary.
3. Form cutters from the measured openings. Place them through the intended material and group them with the positive sections. Check every opening and the remaining walls.
4. Compare the rebuilt shape with the source at several locations. Confirm closure and volume, then apply Geo center.
5. Review the continuous printed frame as one piece. Compare contact and downward faces in reasonable poses without changing the assembly scene.

## CASE-ASSEMBLY-04 — set of thin panels

1. Make an inventory of the panels and their mating features. Record each outline, thickness, hole centre and assembly datum.
2. Build each positive panel from its measured profile. Add through and blind cutters with the appropriate depth.
3. Group each panel with its cutters. Check holes from both faces and compare the panel against its source.
4. Place the completed panels at their documented assembly positions. If those positions are unknown, label the layout as provisional.
5. Group the set, apply Geo center and review each panel's bed contact, projections and potential support access.

## CASE-ASSEMBLY-05 — chair with a perforated seat

1. List legs, posts, rails, braces, back and seat. Establish the seat height and common datums.
2. Build one leg and one rail, then copy to matching positions. Check the mating faces and rail ends.
3. Build the seat blank. Place the hole cutters from the same datum, group them with the seat and verify all openings.
4. Assemble the back and supports, then group the chair. Check for unintended overlaps and apply Geo center.
5. Review the seat, rails and posts as separate printable parts or rigid groups. Record thin features and contact patches. Load capacity and physical joints remain untested.

For every case, record the independent review and any unverified conditions. Use the [printability review](printability-review.md) and [motion review](rotation-review.md). Record the final efficiency estimate using the skill's reporting rules.

### Site verification note

Expand the group tree before counting positive sections. A single blank plus a cutter group does not meet an exercise that requires several positive sections. Check the named sections and the cutter separately after grouping, and compare the resulting bounds. If a heavy grouping interrupts the connection, reconnect the same editor without clearing it and inspect the scene before retrying. The operation may already have completed.

After ungrouping, a scene summary can show generic names while the displayed history retains the original labels. If MCP rejects the names, verify the exact selection before using the editor's Group button, then restore the group name through MCP. Check the tree and dimensions again.

For repeated rotating units, record the editor's collision warning and the object it names. Stop at the warning and review the intended contact with the frame or pin independently. For drawers, preview several Pull distances and record each result. A green preview covers the sampled pose and does not establish continuous travel or physical fit.
