# Grounder ruling 4 (sonnet, read-only Explore), 2026-12-23, lane mclotset574: mobile/__tests__/buildScene.logic.test.ts
RULING: yes. Add the file to the Files line; test-only re-pins with dated prior-pin comments.
- A10 times the loader by engineFor's interior no-lane key, whose engines carry LOADER_ROWS (M:7450-7459); sampleOf moves from [3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484] to [2123, 2123, 2198, 3165, 2476, 2847, 2045, 3484], equal to the mock loader's own L_SAMPLE (M:7470, run by the lane in headless Chromium). The plan records this as a task-572 pin that may move.
- No ruling pins the sample values: RR-0728 counter (a) asks "larger and realistic" (MORNING-DECISIONS.md:3750-3762); RR-0601-0603 call samples illustrative (:3093-3103).
- S5 and S6 mixed two engines (test loaderEngine timing, buildFrame engineFor counter); they read turnStart/landAt from engineFor({corner:false, lane:false}). S14 re-pinned to the mock values.
- No other reader: the web landing keeps loaderEngine and never reads sampleOf; buildFrame.property only checks shape.
