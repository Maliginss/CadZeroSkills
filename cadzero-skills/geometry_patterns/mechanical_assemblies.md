# Separable assemblies

1. Map subassemblies, individual parts, dimensions in mm, materials, anchors and sources. Derive scale from corresponding lengths and check a second axis. Verify unknown dimensions or ask. A perspective image alone cannot establish exact millimetres.
2. Create independent primitives with stable IDs, including every repeated instance. Never union or subtract parts at creation. Use logical groups only after checking parts. Immediately undo any Boolean that loses parameters and compare against the original JSON.
3. Test two parts on a copy before bulk import. After import and reopening, select each, resize one dimension of A, then remove A. Verify B's geometry, material, position and parameters. Restore the copy. A single mesh without history replacing multiple parts fails. Resizing a mesh does not prove profile editability.
4. Compare side, plan and front projections to sources. Record discrepancies, fix only affected units, repeat checks and log verified practices and limitations.

## Repeated units

Use side and position as instance keys. Give each wheel, disc, hub and fastener a separate ID and material. Measure pitch from a datum. Changing one radius must leave its neighbour intact. Check travel limits, clearance and removal before repeating. Preserve the rotation axis independently of the bounding box centre.

[Assembly record](../references/reference-driven-modeling-workflow.md) · [Rotation checks](../references/rotation-review.md)
