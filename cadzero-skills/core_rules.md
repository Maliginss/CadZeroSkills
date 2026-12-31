# Mandatory rules

- Before writing, verify editor URL, MCP session and scene inventory. Stop writes on mismatch. Keep the original JSON separately.
- Leave licensing, plans, keys and permissions untouched. Report unavailable capabilities. Exclude secrets and private paths from examples.
- Keep English and Russian in sync. Use i18n for UI text and check both locales, units and decimal separators.
- Give every part its own dimensions in mm, source, material and ID. Never use Booleans at creation. Immediately undo Boolean parameter loss and verify recovery.
- Verify structure after a successful server response using the [MCP procedure](ai_workflows/mcp_integration_guide.md).
