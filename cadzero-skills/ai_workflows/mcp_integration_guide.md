# Working through MCP

1. Check available tools, session and scene_summary. Match IDs, names, bounds, units and positions to the intended tab. Save a backup. [Recover a failed connection](../references/mcp-connection-recovery.md).
2. On a copy create two independent primitives. Check parameters and materials before replication. Test nested groups with the current import_json_objects implementation. Never fabricate merge history. Stop on flattening and test separate roots.
3. Read back the scene, export JSON and compare trees. Refresh IDs after reopening. Run the [independence check](../geometry_patterns/mechanical_assemblies.md). Report profile parameter loss if only mesh scaling survives.
4. Edit verified targets only. Read back after a timeout before retrying an import to avoid duplicates.
