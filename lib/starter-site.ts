import { mockData } from "./mock-profile";
import type { MockData } from "./types";

// The content a brand-new account starts with. For now it clones the demo
// site as a ready-to-edit template and personalizes the name/handle; the user
// customizes the rest in the editor (M3).
export function buildStarterData(displayName: string, username: string): MockData {
  const data = structuredClone(mockData);
  data.profile.name = displayName || username;
  data.profile.handle = "@" + username;
  return data;
}
