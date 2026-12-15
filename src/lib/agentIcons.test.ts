import { describe, expect, it } from "vitest";
import {
  agentIconNeedsDarkInvert,
  getAgentIconSrc,
  hasAgentIcon,
} from "./agentIcons";

describe("agentIcons", () => {
  it("maps both DimAgent targets to the bundled icon", () => {
    for (const key of ["dimagent", "dimagent_shared"]) {
      expect(hasAgentIcon(key)).toBe(true);
      expect(getAgentIconSrc(key)).toBe("/agent-icons/dimagent.png");
      expect(agentIconNeedsDarkInvert(key)).toBe(false);
    }
  });

  it("returns null for an agent without a bundled icon", () => {
    expect(hasAgentIcon("not-a-real-agent")).toBe(false);
    expect(getAgentIconSrc("not-a-real-agent")).toBeNull();
  });
});
