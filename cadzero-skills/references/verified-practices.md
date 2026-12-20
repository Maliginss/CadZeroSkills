# Reusable modeling practices

This reference summarizes general procedures for practice assemblies. Model inventories, steps, and limitations are in the [exercise catalog](verified-exercises.md). No single procedure proves function, strength, or printability.

## Building and grouping

- Start from a parts inventory and choose a shared datum. Set the support plane and axis directions before placing components.
- For repeated parts, build and verify one instance before duplicating it. After each copy, check the count, coordinates, dimensions, and part identity.
- A through-hole cutter must cross the material and extend beyond both faces. Mark all cutters as holes before grouping, then inspect the resulting openings from several directions.
- When extracting an STL section, count closed contours and open chains separately. Confirm that every section segment belongs to exactly one closed contour; finding the expected number of loops alone does not prove that the section was stitched completely.
- Group only after checking the inventory, contacts, orientation, holes, and expected envelope. After grouping, verify the name, child count, dimensions, and views again.
- When working with nested groups, check the bounds after every merge. If the envelope or silhouette changes unexpectedly, stop and compare against the inventory; do not build on top of a suspect group.
- Distinguish geometric scale from camera zoom. Zoom changes the view, not part dimensions.

## Checking repeated parts and local variants

- Use the CadZero view-from-outside as an independent review before copying and after assembly. A shared silhouette and function make parts candidates for a repeated node; they do not prove that the parts are identical.
- Align the nodes by a functional datum—such as a motor axis, hinge, fastener centres, or channel—and compare them in one local coordinate frame. Check contours, openings, fits, and transitions in several corresponding sections or heights; compare rotation and reflection separately when needed.
- If the measured core matches but local regions differ, preserve those differences as source variants. Copy only the confirmed common core and keep separate geometry where the difference remains unexplained; do not “correct” the model to symmetry from visual similarity alone.
- Record the comparison basis, sections or poses checked, detected differences, and confidence. If a boundary cannot be measured, mark it unverified instead of replacing it with a guess.

## Materials and evidence

- The selected group's color may not show the material of each child part. Verify material in each part's properties.
- Treat mass as an estimate when the editor warns about open geometry or intersections. The warning alone does not identify the cause.
- Record what was actually measured: part count, envelope, axes, clearances, and inspection results. Label assumptions and untested properties separately.
- After reconnecting or changing a scene, recheck the object list and selected model before continuing. A successful connection does not prove that the expected parts are still present.

## Moving parts

- Check the static assembly first, then review the geometric motion path when needed to assess clearances. For any solid of revolution, even a complex one, do not spin-test around its axis: measure its profile, outer boundaries, centreline, and clearances. For asymmetric parts or linked assemblies, review the path by moving only the needed part or smallest rigid subassembly. Pendulums are usually multi-part assemblies; review independently moving links separately. For linear travel of doors, hatches, drawers, and quills, use **Pull** on the moving part and check the guides and full available travel. Record the axis/hinge, starting pose, range, and smallest visible clearance.
- A collision warning means stop the motion and record the intersecting parts. Check hinge geometry, axis placement, and the starting layout; do not push parts through an intersection. Repeat geometric review after correction only along a clear path; the user decides whether to perform a separate functional mechanism test.
- Distinguish a part's geometric path in the editor from a linked mechanism. A path review shows only clearances in sampled poses; it does not prove transmission, a bearing, or strength. Leave final functional tests to the user with a warning about the limits of geometric review.

## Independent printability review

- Inspect the exported mesh and slicer paths separately from the CAD view. Check mesh closure, thin walls, overhangs, supports, first-layer area, and clearances in moving assemblies.
- State the printer, material, nozzle, and profile when citing numeric thresholds. Overhang angles and minimum wall thickness depend on those conditions.
- Keep statuses distinct: “preliminary CAD review,” “slicer reviewed,” and “test print verified.” Do not raise a status without new evidence.

## Importing composite JSON models

- Compare the rendered `scene` structure with the composition history in `mergeData`: one root `Mesh` can be a flattened rendering of a nested group, so the scene object count is not the part count.
- Traverse the composition recursively. Distinguish each group's direct children from terminal leaf parts; do not add these counts together or treat `partCount` as a leaf count without checking.
- Preserve node meaning, identifiers, transforms, operation order, and hole flags (`isHole`). Validate structure and geometry before import; afterward, check the number of added roots, dimensions, position, and whether the nested tree was preserved.
- Keep imported root names under 100 characters. MCP summaries truncate longer names, and a later action using the truncated string may fail its exact-name guard; retain the JSON's original name and use the fresh scene ID.
- Treat a repeated import as creating a separate copy; verify that import appended objects to the scene and did not replace the existing scene.
- Import a nested model into the current scene: note the existing root objects first, then confirm that the new roots were appended and the old ones remain. If an error occurs, reread the scene; if the import partially completed, remove only the objects from that attempt that you can identify exactly. Never clear the whole scene or create a duplicate scene for rollback.
- Place imported roots in any free area of the scene. Dimensions and the bounding-box center are enough to check placement; separate `minMm`/`maxMm` values are optional.

## Freeform profiles and wrapping around a cylinder

- For a complex STL outline, extract a closed section at a measured height. Distinguish the exterior contour from internal loops: preserve those as separate openings/cutters instead of silently filling them. If simplifying to fit the vertex limit, record the tolerance, compare dimensions and deviation from the source mesh, and do not call an exterior-only profile a complete part reconstruction.
- Create one simple positive **Material-Material** blank that contains the intended part, then place the required **Material-Hole** volumes inside it. These remove internal voids, holes, slots, and excess stock needed to form the exterior contour. Group the blank and removal volumes; the Boolean result is the finished geometry. CadZero subtracts marked volumes during grouping; the Hole flag alone does not perform subtraction.
- Build non-standard positive bodies and cutters with more than primitives: define a section with **Freeform Profile**, then use **Wrap Object** to deform it along a cylindrical surface, including a closed loop. This can produce a multi-lobed quadcopter motor base. Alternatively, place a complex **Material-Hole** profile inside a cylindrical blank and subtract it by grouping. Check dimensions and topology afterward; wrapping does not fuse the target and detail, and a successful group response alone does not prove every cut is correct.
- Measure only what is needed to define and position the blank and removal volumes. Use sections to check the result or clarify an ambiguous boundary; a change in contour count alone does not require another body or layer. Do not derive one cutter or finished layer from each section.
- Do not replace full 3D removal volumes with a stack of 2D slices. If available operations cannot build the required subtractive shape, record the specific tool limitation and find a way to define its full 3D geometry; do not present a stepped proxy as an exact parametric model.
- When checking individual openings or slots, classify contours by nesting depth: subtract voids and preserve material islands. A through-cut removal volume must pass through the blank and extend slightly beyond the intersection faces. After grouping, verify exact membership, bounds, and every opening from both sides; a successful group response alone does not prove every subtraction is correct.
- Start with a simple closed outline in the “Freeform Profile” tool and set its extrusion thickness. Through MCP, use `create_freeform_profile`: the outline lies in the XZ plane, thickness extends along +Y, and the profile needs 3–128 vertices without self-intersections. The “Hole” flag only marks the separate part as a cutter; it does not perform the subtraction by itself.
- Preserve source coordinate precision when passing measured points to a validator or geometry builder. Premature rounding can create artificial touches or self-intersections; if validation fails, inspect the reported edge pair and retry at full precision before removing or moving source vertices.
- Check the returned position after creating a profile. `create_freeform_profile` places the extrusion from Y=0 by default, so explicitly align the positive body and its cutters along the extrusion axis before grouping. Verify their Y centres and ranges in a fresh scene summary: a cutter that does not intersect the material can remain in the group without cutting the base.
- Before changing a scene, confirm that MCP is paired with the intended editor, then read a fresh scene summary. Add the profile and test cylinder as separately named objects; do not replace existing parts.
- If status or scene summary reports that the editor is not paired, stop all mutating commands. Restore the connection with the AI connection control in the intended editor and make sure it uses the intended MCP session. Then recheck status and request a fresh read-only scene summary; continue only after the pairing and expected scene contents are confirmed. A previous successful connection does not prove that pairing is active now. Do not switch to a different editor or session to work around a lost connection.
- When wrapping around a cylinder with the MCP command `wrap_object`, `closeLoop=true` maps the detail’s entire X width through 360° around the Y axis. To preserve circumferential length, set the profile X width near `2πR` at the cylinder’s base radius; otherwise the circumferential direction will stretch or compress. The Y dimension remains the axial thickness; Z relative to the profile’s lower bound sets the radial offset from the cylinder surface. Measure the radius and cross-section first: this operation deforms geometry, does not fuse it to the cylinder, and does not guarantee that proportions are preserved in other directions.
- After the operation, check the target and detail IDs, bounds before and after, loop closure, and scene summary. Inspect the result topology: `warning` or `not checked` requires mesh inspection and slicer review before printing. A geometric result does not prove fit, strength, or mechanism function.
- A repeated wrap should first return a confirmation request without changing the scene. Restore the original geometry only after explicit confirmation, then recheck the bounds and result. For a group, verify that child parts and their individual identities remain after deformation and ungrouping.
- This procedure was checked through MCP in a separate experiment with a cylinder target and one mesh detail, including the repeat confirmation and a repeat from the restored source. This does not verify wrapping groups or polygonal targets; test those cases separately. Record actual dimensions and MCP responses for each new geometry.

## Imported 3D cutters

- For a closed volumetric cutter in CadZero JSON, set `object.userData.isHole=true`. Import appends it to the scene; grouping with a positive body performs the subtraction.
- Prepare a consistently oriented closed mesh: every edge must belong to two adjacent triangles and shared edges must run in opposite directions. Incidence counts alone are insufficient: incorrectly wound caps can leave no boundary edges yet produce an incorrect CSG result.
- Check `mmPerUnit` and the actual imported bounds, then pass the cutter through the material and slightly beyond its entry/exit surfaces. After grouping, inspect the opening from both sides and compare the bounds.
- If MCP does not expose the result mesh, label CSG topology as unverified. A visible opening and matching bounds do not prove that the output mesh is closed or printable.
