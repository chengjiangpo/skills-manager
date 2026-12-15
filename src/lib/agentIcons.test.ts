import { describe, expect, it } from "vitest";
import {
  agentIconNeedsDarkInvert,
  getAgentIconSrc,
  hasAgentIcon,
} from "./agentIcons";

describe("agentIcons", () => {
  it("maps DimAgent to its bundled icon", () => {
    expect(hasAgentIcon("dimagent")).toBe(true);
    expect(getAgentIconSrc("dimagent")).toBe("/agent-icons/dimagent.png");
    expect(agentIconNeedsDarkInvert("dimagent")).toBe(false);
  });

  it("maps the shared target to its generic icon", () => {
    expect(hasAgentIcon("agents_shared")).toBe(true);
    expect(getAgentIconSrc("agents_shared")).toBe(
      "/agent-icons/agents_shared.svg"
    );
    expect(agentIconNeedsDarkInvert("agents_shared")).toBe(false);
  });

  it("returns null for an agent without a bundled icon", () => {
    expect(hasAgentIcon("not-a-real-agent")).toBe(false);
    expect(getAgentIconSrc("not-a-real-agent")).toBeNull();
  });
});
