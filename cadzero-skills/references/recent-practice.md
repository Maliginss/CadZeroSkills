# Five practice methods

These are original teaching examples. Coordinates below are local X/Z millimetres, with Y vertical. Build one blank, apply cutters, add any separate solids, then group. Run **Geo center** on the finished group and compare its bounds before and after. Keep joint axes as separate datums.

## CASE-17 — compartment tray

1. Make a 112 × 70 × 10 blank with 4 mm corner chamfers.
2. Make an 18 × 22 pocket profile with 2 mm corner chamfers. Set it to Material-Hole and place its bottom 3 mm above the base.
3. Copy it to X = −36, −12, 12, 36 and Z = −15, 15. Extend the cutters past the top.
4. Group the blank and cutters. Check the eight pocket floors and the walls between them.
5. Apply Geo center. Screen the base contact and pocket walls for printing; a slicer check remains necessary.

## CASE-18 — drilling template

1. Make a 128 × 56 × 4 plate with 3 mm corner chamfers.
2. Create a 5 mm diameter, 16-sided cutter through the plate. Copy it at X = −48, −16, 16, 48 and Z = −16, 16.
3. Group and check all eight holes and edge distances. Apply Geo center.
4. Compare the flat faces as possible bed contacts and inspect hole walls in a slicer.

## CASE-19 — four-arm display assembly

1. Make a 6 mm thick blank. Draw one quarter of the outline through (30.406,21.920), (36.062,27.577), (36.416,32.880), (32.880,36.416), (27.577,36.062), (21.920,30.406), (0,16). Rotate the outline 90° three times.
2. Cut 3.6 mm holes at (±29.7,±29.7) and 2.4 mm holes at (±6,±7). Check all intersections.
3. Add a 22 × 26 × 7 cover, four 10 mm diameter, 5 mm high supports, and four separate blade profiles. Place supports at the outer hole centres and keep the intended 0.2 mm assembly gaps.
4. Check each blade around its own axis in the required poses; inspect the full sweep if clearance matters. Group, apply Geo center, and check the child placement.
5. Inspect the blank, supports and blades separately for bed contact and support access. The gaps require a joining design for a physical assembly.

## CASE-20 — six-arm display assembly

1. Make a 6 mm blank from one sector through (37,−6), (45,−6), (49,−2.5), (49,2.5), (45,6), (37,6), (13.856,8). Repeat at 60° intervals.
2. Cut six 3.6 mm holes at radius 42 and four 2.4 mm holes at (±6,±7). Check the complete pattern.
3. Add a 22 × 26 × 7 cover, six 10 mm diameter, 5 mm high supports and six blade profiles. Check the 0.2 mm gaps between separate pieces.
4. Check the individual blade axes and poses, group and apply Geo center. Verify the six repeated interfaces.
5. Screen the pieces separately for contact and overhangs. Design physical joints before printing an assembly.

## CASE-21 — swept-wing display assembly

1. Draw the closed outline through (0,58), (5,52), (8,20), (60,8), (60,0), (12,4), (7,−35), (26,−45), (26,−51), (6,−47), (4,−58), (−4,−58), (−6,−47), (−26,−51), (−26,−45), (−7,−35), (−12,4), (−60,0), (−60,8), (−8,20), (−5,52). Extrude 6 mm.
2. Cut 2.4 mm holes at (±22,8), (±38,8), (±48,6), (±3,−38). Check that all eight pass through.
3. Add the cover and three separate detail bodies from the planned interfaces. Check their positions and the 0.2 mm separation from the blank.
4. Group and apply Geo center. Inspect the tip, wing edges and tail before choosing a print orientation.
5. Review the parts separately for support access. Physical joints, strength and flight performance remain unverified.
