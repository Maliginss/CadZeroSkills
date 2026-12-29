# Complex polygonal assembly practices

After verifying a new modeling method in the scene, record the problem it solves, the construction steps, the measurements supplied by the user, and the checks performed. Public guidance describes the method without source files, identifiable geometry, a specific model listing, or private data.

## Continuous tracks

Build the belt as a closed mesh around two straight runs and two rounded ends. Specify belt width across the vehicle, end radius, and belt thickness independently. Four rectangular bars leave square ends. Before adding detail, compare belt width with hull width and the visible road wheels from front, top, and side views. Wheels and idlers should fit within the belt and remain visible through its opening. Tread cleats should span the working width. Take wheel count and positions from the user's dimensions or the selected reference.

When correcting the hull scale, do not automatically scale track width with it. Measure the vehicle's total span, hull width, each belt width, and how the belts overlap the hull. Correct the hull's transverse size and belt positions separately, then preserve or recalculate the working belt and cleat widths from the reference. Recheck both sides after the transform, including wheel visibility inside the loop and track contact with the scene plane.

## Raised links on a continuous track

Keep the continuous closed belt as the supporting geometry. Add separate closed links along both straight runs and around the curved ends when the visible surface needs relief. Derive each link's centre and orientation from its position on the path and its local tangent. Tie the spacing to link length and keep it consistent around the loop. Links should follow the outside surface without visible gaps or floating; the belt must still close the track if detail is hidden. Check both sides, the ends, width, spacing, and closure of every part, and keep polygon count proportional to the model scale.

## Smooth shells and surface-flush details

When a body profile has sparse sections, interpolate section centres and radii, then add enough samples along the body and around its circumference. Smooth normals on curved shells while preserving real flat panels and sharp edges. For windows, lettering, and coloured inserts on a curved surface, calculate every contour point on the same shell; do not place a flat oval or label at a constant height where the surface bends. Keep a tiny offset for visible paint. For an actual recess, build a closed insert or a cut with explicit depth. Check counts and spacing on both sides, then review the silhouette, boundary edges, and mesh density.

## Softening end contours with multiple sections

When a long body looks like a rectangular block, define several cross sections along its length instead of one box. Gradually reduce the width and lower height at the ends while preserving support surfaces, mounting points, and dimensions supplied by the user. Join matching vertices of adjacent sections with closed quads and consistent winding. Review front, rear, side, and top silhouettes, then check mesh closure, normals, and degenerate faces. Keep genuinely planar armor or mounting surfaces flat rather than rounding them solely for appearance.

## Overtrack shelf and rotating-joint skirt

Build an overtrack shelf as a continuous thin closed mesh along each side, from rear to nose. Overlap its inner edge with the supporting hull and place its outer edge above the working width of the track. Fit short front and rear sections to the hull slope; a separate rectangular nose fender can stick above the glacis. Review both sides from above, from each side, from the front and rear, and from below.

To reduce a visible gap under a rotating subassembly, add a shallow skirt around its intended axis and, where needed, a support plate under the rear bustle. Keep both in the rotating group without moving its pivot. Check clearance and rotation separately: hiding a gap visually does not establish collision-free motion.

## Sectional armor on a sloped surface

Define the supporting face and its actual slope first. Build each protective module as a closed prism with a polygonal front outline and a rear face that slightly enters the supporting body. Vary the centre section and side wedges according to the reference, leaving functional openings clear. Check from the front and above that the modules form one coherent silhouette rather than a row of unrelated rectangular blocks. Keep dimensions tied to the user's measurements, then inspect face winding, mesh closure, and physical contact.

## Supported parts

Identify the supporting body for every panel, grille, tank, and accessory. Check contact in coordinates and several views. If a part appears to float, add a mount or correct its placement. A single view cannot prove contact. Check the lowest track and other support points against the scene plane. Component analysis is an initial screen; touching or intersecting closed volumes do not yet constitute one printable solid.

## Rotating subassembly

Keep the hull and rotating subassembly as separate editable objects. Measure the rotation axis first, build child parts relative to it, and preserve it as a functional datum. Use Geo center for finished ordinary parts without replacing an intentional rotation axis. Test motion with CadZero's Rotate tool and inspect clearances at several angles.

## Final review

Check user-provided dimensions, scale against neighboring objects, materials, and scene inventory. Review front, side, top, and oblique views for support, visible belt width, projections, and clearance. Save an editable project and test importing a copy; remove the test copy afterward. Verify mesh closure and printability separately: an editable polygon mesh does not guarantee either.

Turn on **Show polygon wireframe** in object properties to find gaps in the hull, tracks, suspension, and turret from several angles. Turn it off when reviewing silhouette and colour. Triangle counts and boundary edges are separate surface checks. Zero boundary edges means the exported surface is closed, but does not rule out intersections between parts or establish printability.


## Distinguishing facets from a displayed mesh

Before fixing a “ribbed” appearance, turn off the polygon-grid overlay and compare the surface from the same view. If the stripes disappear, they were displayed mesh edges, not the body shape. If they remain, densify the geometry and check smooth vertex normals. As a starting point for a shell around 200 mm long, use longitudinal spacing no greater than 0.5 mm and at least 64 samples around the circumference; keep normals split at genuinely sharp joints and flat panels. Check the triangle budget before replacement, then recheck the silhouette, dimensions, and mesh.

Place transverse shoes by the local tangent and continue them around both curved returns; calculate spacing from arc length so the tread pattern does not stop at the nose or rear. Side-link plates do not replace full-width transverse shoes.

Check the material in the lit viewport, not only in the palette: the main hull color should remain readable while running gear may stay darker. Before import, verify the material assigned to the largest mesh so a dark fill does not hide the silhouette and details.
