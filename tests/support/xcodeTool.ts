import { spawnSync } from "node:child_process";

// macOS ships /usr/bin shims for Xcode tools such as ibtool even when only
// the Command Line Tools are installed; the shim then fails. Ask xcrun, which
// the tests use to reach the tool, instead of checking the platform or the
// shim's path. Returns the skip reason, or undefined when the tool resolves.
export const xcodeToolUnavailable = (tool: string): string | undefined => {
  if (process.platform !== "darwin") return `${tool} requires macOS with Xcode`;
  const probe = spawnSync("/usr/bin/xcrun", ["-f", tool], {
    encoding: "utf8",
  });
  if (probe.status === 0) return undefined;
  const detail = (probe.stderr ?? "").trim() || probe.error?.message;
  return `${tool} is unavailable: xcrun -f ${tool} failed${detail ? ` (${detail})` : ""}`;
};
