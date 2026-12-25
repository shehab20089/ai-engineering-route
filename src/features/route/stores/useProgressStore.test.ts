import { beforeEach, describe, expect, it } from "vitest";

import { initialProgress, pickProgress, useProgressStore } from "./useProgressStore";

const store = () => useProgressStore.getState();

describe("useProgressStore", () => {
  beforeEach(() => {
    useProgressStore.setState({ ...initialProgress, undo: null });
  });

  it("undoes marking a step as done", () => {
    store().markDone("ts-sdk");
    expect(store().done["ts-sdk"]).toBe(true);
    store().undoLast();
    expect(store().done["ts-sdk"]).toBeUndefined();
    expect(store().undo).toBeNull();
  });

  it("brings everything back after clearing, notes included", () => {
    store().toggleDone("ts-sdk");
    store().setNote("ts-sdk", "Tool runner is in beta");
    const before = pickProgress(store());
    store().clear();
    expect(store().notes).toEqual({});
    store().undoLast();
    expect(pickProgress(store())).toEqual(before);
  });

  it("adds a course once and takes it off again", () => {
    store().addBack("mcp-intro");
    store().addBack("mcp-intro");
    expect(store().restored).toEqual(["mcp-intro"]);
    store().leaveOff("mcp-intro");
    expect(store().restored).toEqual([]);
  });

  it("keeps the weekly pace in range", () => {
    store().setHoursPerWeek(0);
    expect(store().hoursPerWeek).toBe(1);
    store().setHoursPerWeek(400);
    expect(store().hoursPerWeek).toBe(40);
  });
});
