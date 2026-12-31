# Verification log

2026-12-31 — An import audit detected 122 meshes in five source groups reduced to one mesh without children or history in the saved scene. Compare the exported tree and test two independent parts before batch import.

2026-12-31 — Local generator test. Changed one of 14 rim radii by 0.1 mm, then removed that rim in memory. Geometry and colour hashes of 726 other elements stayed identical. Editor behavior remains untested.

2026-12-31 — Check isAssemblyGroup handling in the active importer. In the patched sandbox we imported two parts, ungrouped them, changed one length by 1 mm and restored it. Adjacent dimensions stayed unchanged. Export retained 857 geometries. Profile editing remains untested.

2026-12-31 — visual_critique carries module evidence into final review. Changes invalidate the previous verdict.

2026-12-31 — One record connects sources, acceptance criteria, assembly and both review stages.

2026-12-31 — After reload, disassemble a 32-part unit, verify a net increase of 31, undo and read the scene back. Test file export separately from tab recovery.

2026-12-31 — Added mandatory third-party model review before silhouette work. Kept replica measurements separate from prototype dimensions and routed disputed features to visual review.

- Check openings against photos of the chosen variant. Before repeating a perforated shell, verify each edge occurs twice in opposite directions, including inner rims. After import, ungroup one repeated unit, undo and compare the scene inventory with the original list.

- For cast surfaces, smooth both the section profile and vertex normals. Check the silhouette and dimensions after import. Keep adjacent panel edges sharp and optional fittings in separate groups.

- Verify span, sweep and planform area from section chords. For a parked aircraft compare nominal length along its axis, record its ground projection separately and test propeller disassembly.
