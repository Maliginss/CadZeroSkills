# CadZeroSkills workflow

1. Read the [rules](../core_rules.md). Create one [record](model_record.json) in the project log or resume it. Set goal, revision and mandatory requirements. Establish the [dimension baseline and mandatory third-party 3D model review](../reference_analysis/README.md).
2. Apply [acceptance criteria](../quality_gates/README.md) at each step. Build through [MCP](mcp_integration_guide.md) using [separable assemblies](../geometry_patterns/mechanical_assemblies.md). Choose a [pattern](../README.md) for the task.
3. Automatically run [outside review](../visual_critique/README.md) in stage mode after silhouette, first unit and import. Record evidence once. On change invalidate the verdict, update revision and check affected units and dependencies. Revisit inputs on repeated failure.
4. Before handoff switch the same review to final mode. Pass the record and original evidence. Inspect the current scene and issue one verdict. Never restart the workflow from inside a review.
5. After a successful iteration log the method, environment, measured outcome and limitations in the [changelog](../changelog.md). Before pausing save project JSON, record and next step.
