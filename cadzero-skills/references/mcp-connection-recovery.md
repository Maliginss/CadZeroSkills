# CadZero MCP connection recovery

Use this sequence when the AI client cannot see the editor, MCP drops, or the available tool list differs from expectations. The goal is to restore the same session without touching the scene or hiding the failure by switching to another MCP server.

## Separate the four links

1. **Editor:** Is the intended CadZero tab open, and does it show a connection error?
2. **Local bridge:** Does the MCP server answer a status check and report the editor paired?
3. **MCP client:** Is the current AI client attached to that server?
4. **Tools:** Does `tools/list` contain the needed tool, and is it available to this plan/mode?

A connected badge on one link does not prove that the others are connected. “Editor not paired” differs from “client not attached”; a missing tool may indicate a plan, mode, or package-version issue.

## Safe recovery order

1. Preserve the current modeling context. The scene and geometry live in the editor; restarting the MCP process does not require making a scene copy. Keep the editor open and avoid any action that clears the scene.
2. Check the **intended** MCP server with a read-only status method. Confirm the editor and AI client belong to the same session and configured server.
3. Call `tools/list`. If the server responds but the expected tool is missing, check the installed package and plan access; do not reinstall blindly.
4. Call `scene_summary` and confirm object count and names. Do not model until the intended scene and client session are verified.
5. If the editor is paired but the client is absent or its tool list is stale, inspect the target MCP client's command, arguments, working directory, environment, and installed package path. Back up that package before updating, and replace only files referenced by the selected configuration. For STDIO, diagnostics belong on stderr; stdout is reserved for MCP messages. Restart only the selected MCP client/process; leave other client settings untouched.
6. If the local server is unavailable, use CadZero's built-in status/recovery control. Let its supervisor complete a restart; do not launch a duplicate process or stop an unknown listener.
7. If the client uses standard MCP HTTP transport, check the URL, reachability from the client environment, and normal authorization. Do not substitute the editor's internal HTTP bridge for the standard endpoint.
8. Recheck status, `tools/list`, and `scene_summary`; compare the scene with its pre-restart observation. Confirm that the intended client reconnected, then continue in that same scene.

## Client alive, editor not paired

If server status shows the MCP client attached but the editor is not paired, or `phone_connection_status` reports no editor for this session, do not restart the client or switch to a neighboring session. Keep the intended CadZero tab open and use its built-in MCP indicator that offers reconnect without clearing the scene. Wait for the connected state, then recheck the server, `tools/list`, `phone_connection_status`, and `scene_summary`; compare the same root object IDs before and after. If the indicator stays in a checking or waiting state, do not edit geometry; identify which connection link did not recover.

## Common symptoms

| Observation | Likely layer | Next check |
|---|---|---|
| MCP server does not respond | Process or local link | Check the normal controller and its log; use built-in recovery |
| Server responds, editor is not paired | Tab/editor token | Open the intended tab and restore the same mode |
| Editor is paired, MCP client is absent | AI client setup/lifecycle | Check server name, launch command, and client log; restart that client |
| Client responds, tool is missing | Version, mode, or plan | Check `tools/list` and the installed package |
| Access disappears after a client exits | Temporary client session ended | Start a new MCP session using the normal setup and verify the scene again |

Do not silently switch to another server or mode when one fails. If the target, tab, or unsaved scene state remains unclear, stop geometry edits and report exactly what could not be confirmed.


## Updating a stale MCP package

1. Find the exact package path in the target MCP client's configuration. Back it up before replacing files; update only the files that client actually launches.
2. Before restarting, inspect the target endpoint and the PID listening on that endpoint. A process name alone does not prove that it is the intended server.
3. Check the supervisor's behavior: `start` may be idempotent and return an already running process without loading the replaced file. Use the supported restart method for the selected server.
4. If the controller only recovers a terminated process, stop only the verified PID for the target endpoint and only when the supervisor is set to restart it. Do not terminate processes by a broad name or affect neighboring MCP clients.
5. After startup, check status and `tools/list`; if needed, reconnect the editor with its native indicator without clearing the scene. Call `scene_summary` and compare the prior root IDs: restarting MCP does not require copying or reimporting the scene.

## Attach an STDIO client to an existing local daemon

If the AI client's tools target a different, separate session, do not use them against the intended editor scene. Check the intended local bridge. When the installed package supports an STDIO proxy to an existing daemon, launch the normal entry point named in the target MCP client's configuration; when the endpoint is already occupied, that entry point may attach the new STDIO client to the existing daemon instead of starting another server.

After launch, verify `initialize`, request `tools/list`, call `scene_summary`, and confirm the scene objects. Keep the STDIO session alive while work continues. Do not change server assignments or stop the existing daemon. If the proxy does not confirm the intended editor session, do not edit geometry.
