# Parametric portrait and virtual assembly plan

Use this method before building a model from a drawing, photograph, or verbal description. The goal is to turn the whole figure into a countable, editable plan of primitives and nested mini-models before assembling anything in CadZero.

For furniture, establish the requested level using the [furniture design guide](furniture-design.md).

## 1. Describe the whole figure

Record the overall envelope in X, Y, and Z, its orientation, major symmetry, and the visible relationships between its parts. Keep supplied dimensions separate from estimates. If a dimension is missing, record a proportion-based estimate and its confidence instead of presenting it as measured fact.

## 2. Make a hierarchical decomposition

Treat the drawing as if it already showed one grouped model, then virtually take it apart:

1. Split the whole figure into recognizable components and subassemblies.
2. Break every component that can be represented directly by CadZero primitives into those base shapes. Count each repeated shape and note its dimensions and scene position relative to the whole model.
3. If a component cannot be reduced to primitives in one pass, retain it as a complex mini-model. Decompose that mini-model in another pass: first identify its simple parts, then model any remaining complex part as a smaller grouped mini-model.
4. Include **Материал / Отверстие** in the decomposition. Record which forms are solid material and which are cutters; note the intended grouping that creates a bore, slot, cavity, or other internal void.
5. Continue until every remaining item is either a counted primitive or a deliberately retained mini-model with its own parts list and virtual assembly plan.

For an arm or mount whose main form is close to cylindrical, start with a cylinder and choose its side count under the shared profile rule at the beginning of CadZeroSkills, checking it against the measured source outline. Account separately for true cylindrical openings and local stops/lobes; use the source to determine which are added material and which are cutouts. Build one representative form and check its bearing surfaces and remaining wall; for a cutout, verify the intersection and depth of its **Материал-отверстие** cutter. Then duplicate the element by rotation around the measured axis. For three matching lobes, verify the count and angular spacing from the source rather than assuming equal spacing. After grouping, inspect every opening, every remaining lobe, and the material between them.

Do not silently omit an awkward remainder. If it cannot yet be decomposed reliably, keep it as a named estimate in the inventory and mark what is uncertain.

## 3. Prepare the parts schedule

Use one row per distinct part type or repeated-part family. Include enough information to create and place every instance:

| Field | Record |
| --- | --- |
| Part / family | A clear name such as `левая стойка` or `ось шарнира` |
| Quantity | Number of instances in the whole figure |
| CadZero form | Cube, cylinder, cone, torus, sphere, gear, thread, or a mini-model |
| Dimensions | X × Y × Z in millimetres; identify source values and estimates |
| Relative placement | Position, orientation, and the parts it must touch or align with |
| Composition | Material or hole; material/density when relevant |
| Parent | The subassembly or mini-model that owns this part |
| Confidence | Given, inferred, or uncertain |

At the end, total the primitive instances across all subassemblies. That total is the build checklist; the number of named top-level figures is counted separately after grouping.

Before opening the scene for construction, choose a common datum and coordinate convention, resolve each available dimension and relative position, and calculate any required geometric scale. Apply one scale factor consistently to dimensions, offsets, cutters, clearances, and moving travel. Camera zoom and displayed units do not change geometry.

## 4. Write the virtual disassembly and reverse build plan

The virtual disassembly starts with the whole model and proceeds toward its parts. Record the reverse sequence that will rebuild it:

1. List the primitives that make each mini-model and which must be marked as holes before grouping.
2. Record the order for positioning and grouping parts inside each mini-model, starting with the smallest parts and ending with the parent group.
3. Record how the completed mini-model can be virtually taken apart again: which group is opened, what its child parts are, and which children are themselves mini-models.
4. Repeat for larger subassemblies and finish with the final top-level grouping. This is the reverse of the top-down virtual disassembly.

This plan is a reasoning aid: it preserves the assembly hierarchy and makes later corrections understandable. It does not imply that CadZero has a separate saved macro or an automatic disassembly script.

## 5. Reveal the scheduled parts, then assemble in reverse order

Create and position the counted primitive instances from the completed schedule. For repeated components, make one representative part and duplicate it, changing only the dimensions, orientation, or position already recorded in the schedule. Check the count before assembly so no repeated part is missing or accidentally added twice; do not extend the scene with unrecorded guesses.

Position and verify simple parts first. Build the planned mini-models, then the subassemblies, then the whole figure—the reverse of the virtual teardown. Keep parts separate when their fit needs a separate visual check. Apply hole subtraction only after confirming cutter orientation and overhang; inspect the resulting openings after grouping. Confirm the final scene contains the expected top-level count and that each composite retains the intended child count.

## Intensive modeling mode

Use the intensive workflow as the default: finish the virtual decomposition, schedule, scale, and build order before revealing geometry on the scene. For a prepared, straightforward primitive-based exercise, aim to place and assemble the model in about three minutes. This is an efficiency target, not permission to omit a part, invent an exact dimension, conceal uncertainty, or skip a required check. If complexity or unresolved source data requires more time, preserve fidelity and verification and record why the target was exceeded.
