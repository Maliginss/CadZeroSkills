# Unified reference-driven modeling workflow

Use this order for models whose resemblance depends on drawings, photographs, or multiple user-provided views. It connects existing CadZeroSkills methods into one controlled loop. It does not replace the detailed decomposition in [Parametric portrait](parametric-portrait.md), mesh checks in [polygonal assembly practice](polygonal-assembly-practices.md), or the independent [CadZero view-from-the-outside review](cadzero-outside-review.md).

## 1. Lock the target and sources

- Identify the requested model variant and the overall dimension stated by the user.
- Lock the reference configuration: turret/gun pose and whether fuel drums, baskets, antennas, and other attachments are present. State whether the requested length includes only the standard vehicle or every visible appendage in that configuration.
- Assign a primary source to each view: side, front, rear, top, and, when useful, isometric. Prefer one consistent variant and do not silently mix modifications.
- Separate directly stated dimensions, proportions inferred from sources, and unresolved values. Record a source and confidence for every estimate.
- If a photo is perspective, use it for shape and feature placement, but do not claim that dimensions were measured from it unless the measurement is reliable.
- Make a compact source map: one primary source for each view and a list of conflicts. Do not combine the silhouette of one variant with details from another.
- Do not combine a specification hull dimension with a photo that has protruding fuel drums or other attachments. If the photographed configuration differs from the specification envelope, scale to the selected visible outline and use the specification as a cross-check, recording the difference.

**Gate:** before geometry, the sources that control the variant and silhouette are clear, and estimates are visible.

## 2. Set scale, datum, and dimension ledger

- Set the axes, forward direction, support plane, and one model datum.
- Calculate one uniform factor from the full envelope requested by the user. Apply it to every part, offset, clearance, protrusion, and travel.
- The full envelope includes the selected configuration and pose. Record hull length, exposed barrel length, and rear appendages separately.
- Keep a dimension ledger with source value, applied value, units, source, derivation, and confidence.
- For a long assembly, separate overall and subassembly dimensions. Record the hull rear, hull nose, turret-ring center, turret front, tool exit, and tip as landmarks; do not infer exposed barrel length from overall length alone.
- Independently verify the full envelope without relying on camera zoom or displayed units. Avoid rounding intermediate coordinates enough to alter a fit or contour.

**Gate:** the model's extreme points and main proportions are known before scene construction.

## 3. Decompose the model into parts and interfaces

Follow [Parametric portrait](parametric-portrait.md) and list every part: name and quantity, parent assembly, dimensions, coordinates, orientation, material or cut role, support/mating surface, and confidence. Mark moving parts and their axes separately. Choose where native CadZero commands fit and where a custom indexed polygon mesh is required.

**Gate:** every part has a role and place in the assembly tree; unresolved shapes remain explicit instead of being hidden by an arbitrary primitive.

## 4. Build the major silhouette without decoration

<a id="assembly-card"></a>

### Assembly card for any multipart object

Keep a short working record. Mark estimates where data is missing. On resumption, compare the record with a fresh scene summary.

- Target and dimensional basis — purpose, units, envelope, origin, axes, distinctive features and assumptions.
- Each module — name, parent, profile, anchor, parent-relative placement, motion axis, count, pitch and exceptions.
- Each pass — expected result, observation, discrepancy, correction and next unfinished step.

**1. Check major forms.** Block out the main volumes with boxes, cylinders and prisms. Compare filled silhouettes in matching views, including negative space, changes in height and interfaces. Perspective photos support shape estimates. Exact dimensions require a known scale in the relevant plane. For text-only briefs check dimensions, symmetry and clearances against the request.

**2. Choose geometry by outline.** Use a box for a straight shelf. Extrude a contour for a trapezoidal side panel. For a tapered housing, define sections at changes in slope and connect corresponding vertices in consistent order. Check end caps and face orientation. Subtract for actual recesses and holes, retaining the cutter with its source part. Keep removable neighbors separate.

**3. Calculate one sample and its pattern.** For six 40 mm slats in a 600 mm opening with equal end and interior gaps, the gap is (600 − 6 × 40) / 7 ≈ 51.43 mm. The first center is 71.43 mm from the edge, pitch is 91.43 mm and the last center is 528.57 mm. Round only for display. Given endpoint centers, divide their separation by N − 1 for N > 1. Place a single instance directly. Count distinct end pieces separately. Before repeating, check one instance, its interface and the far endpoint. Check handedness of hinges, handles and other asymmetric features after mirroring.

**4. Assemble through MCP by module.** Keep dimensions and formulas in one place. For many repeats, simple solids may be computed programmatically and supplied as editable JSON through MCP when compatible with the brief. Try a small module by the same route first. Compare observed bounds with predictions after each operation. For grouping without geometry changes, take the minimum and maximum across all parts on each world axis. If the envelope grows unexpectedly, check units, rotations and duplicate parent offsets before continuing.

**5. Check disassembly.** Distinguish scene objects, nested solids and individually editable parts. On a copy, check that a module can be opened, one part selected and the assembly restored. If import exposes only whole objects, also save a project with independently named parts in their assembled positions and disclose the limitation. After a timeout, read the scene before retrying and compare names, counts and positions. Framing the view does not save a file.

Create a separate blockout containing only main masses and contours. It has no small details. Even for a scripted build, emit and review the blockout first; do not generate the detailed assembly in one pass before this gate.

- Compare the model and the corresponding reference from the same direction: side to side, front to front, and top to top.
- Overlay pixel contours only on orthographic or calibrated sources. For perspective and oblique photos, choose a similar model camera and compare qualitatively; do not treat the image as a dimensioned drawing.
- Normalize scale and orientation consistently; do not compare different perspectives as if they were orthographic drawings.
- Check the overall envelope, the main lengths and heights, spacing between assemblies, and characteristic slopes.
- Compare named landmarks: hull ends, track path, road-wheel centers, turret-ring center, turret boundaries, gun axis, and muzzle. Check gun outside diameter against hull height and ring diameter.
- Render side, front, and top views and overlay each against its corresponding source at matching direction and normalized scale. Use perspective references only for features not materially distorted by the camera.
- Correct the shape before passing this gate. Added detail cannot compensate for a wrong silhouette.
- Save a review packet: selected-configuration map, dimension ledger, same-direction projections, source/blockout overlays, and a table of named-landmark deltas.
- User-stated dimensions must match within 0.5%; high-confidence landmarks within 2% of the full envelope; medium-confidence landmarks within 4%. Mark low-confidence uncertainty explicitly. Low confidence cannot excuse a visible contour mismatch.
- A missing, extra, detached, or doubled major part fails this gate. If a needed view or overlay is missing, the gate is blocked rather than passed.

**Gate:** the review packet shows that available key projections agree with sources; measured deltas and visible mismatches are recorded and corrected before detailing. The script stopped at the blockout and did not generate the detailed assembly early.

Run a short outside review of the silhouette at this gate. If a critical part looks attached as an afterthought, oversized, misplaced, or unsupported, return to the source map and blockout. Do not hide the mismatch with a ring, plate, or extra decoration.

## 5. Add details in passes and assemble bottom-up

- Work on one subassembly at a time and compare each new group with its source.
- Validate one representative interface of each type first: barrel to mantlet, turret to ring, fender to hull, and shoe to track. Replicate similar details only after the representative passes.
- For repeated parts, build and check one representative, then replicate it at the planned positions and orientations. Recount instances against the parts schedule.
- Give every part a concrete support or mating interface. Check contact in at least two projections; one good view cannot prove a part is supported.
- Keep parts separate until their shape and interface are checked. Then assemble the hierarchy in the reverse order of virtual decomposition.
- Do not add a second major weapon, support, panel, or protrusion by default: every feature must match the selected variant and its source.

**Gate:** counts, positions, and interfaces match the schedule; no model part is left loose outside the root assembly.

## 6. Verify geometry, not only containers

- Confirm that each geometry node contains vertices and polygon indices. A group without a surface is not a modeled part.
- Check bounds, triangle count, normals, mesh boundaries, and connected components with available tools. Closure, intersections, and printability are different checks.
- Check contact and overlap for separate parts; closed volumes grouped together do not necessarily form one fused volume.
- Compare the mesh to the task: large armor panels should remain planar, shells need enough density for their shape, and a displayed grid must not be mistaken for faceting.

**Gate:** every required check has direct evidence or an explicit **not checked** label.

### Reviewing panel rows and bends

1. Compare both revisions at the same scale and camera angle. Check row endpoints, count, gaps and slope in two views. For a diagonal row, align both edges of each panel with the shared slope to prevent a stair-step outline from above.
2. Test one panel before mirroring. In a closed indexed mesh with shared vertices each directed edge must have exactly one reverse partner. If fan triangulation violates this at a concave bend, split the profile into convex sections at the bend and recheck both mirrored copies.
3. Check clearances, self-intersections and support contacts separately. Edge pairing alone cannot prove printability.

## 7. Check materials and appearance

Assign color after the shape pass. Inspect it in the lit scene, not only in the palette. Turn the mesh overlay off to judge silhouette and on to find gaps or coarse areas. Check that dark material does not hide the main surfaces and that small contrasting details do not accidentally change the silhouette.

## 8. Conduct an independent review and loop back

Use [CadZero view from the outside](cadzero-outside-review.md) as the independent final pass. Compare the request and actual scene, the parts schedule and group tree, projections and contacts, mesh and dimensions. For every finding, record evidence, severity, and correction.

- Do not average a failed mandatory requirement with successful minor details.
- If a critical shape or view fails, return to that stage, fix it, and repeat the affected checks.
- Use **passed**, **failed**, or **blocked** only under the independent protocol's criteria. An unavailable editor screenshot or missing geometry inspection blocks evidence; it does not count as a pass.
- Do not claim “100% resemblance” without measurable criteria. If a percentage rating is requested, label it subjective and list the evidence.

When resemblance is poor, diagnose in this order: variant/source set → scale and datums → silhouette and landmarks → interfaces and part directions → detail and material. A closed mesh is not evidence that the object resembles its source.

## When the result looks generic

- Treat the visual gate as failed even when the length, polygon count, and mesh closure match the plan.
- Do not validate dimensions with values that were passed into the generator. Compare an independent render with the source contour and mark deviations not encoded in the inputs.
- First record the three most visible differences in a thumbnail: overall profile, characteristic shapes of major assemblies, and their placement. Fix those before adding small decoration.
- Verify that the shape of each identifying assembly is described from the source: slopes and transitions, not only length/width/height or labels such as “turret,” “armor,” or “track.”
- Keep incompatible views and variants separate. Do not transfer equipment from one image to another configuration without flagging the choice as uncertain.
- For a model around 100 mm long, prioritize a readable silhouette and distinctive large features; add tiny fasteners only if they remain visible at normal viewing scale.
- For a historical or production vehicle, a model name does not prove that the references are compatible. Do not combine T-90M and T-90SM/MS images into one geometry set until the specific variant, year, and equipment fit are checked. Give every silhouette-defining part one controlling view and mark other sources compatible, contextual, or rejected.
- Before building volumes, trace the main contour and describe its transitions: where a face slopes, where width changes, where a step begins, and which surface a part attaches to. A part described only by its name and three dimensions is not ready for modeling.
- Judge the filled shape without mesh-edge display first; enable the mesh separately for polygon inspection. Triangulation diagonals must not substitute for silhouette review.

## 9. Finish and report

Put the model into one named top-level group, check full bounds and scene inventory, use Geo center only when needed and without breaking an intentional motion axis, and save an editable project when the user needs it. In the report, separate confirmed, estimated, and blocked items: dimensions, parts, mesh, silhouette, materials, and remaining checks. For training, clear the scene only when explicitly requested and after a fresh summary; then confirm the empty scene before the next build.
