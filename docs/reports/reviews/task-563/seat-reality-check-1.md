Seat: reality-check
Head: a0d9f2e4575c65a4fa44754845d165554d55cf03
Plan: task-563 at a0d9f2e4575c65a4fa44754845d165554d55cf03 (PLAN-563-v1)

Method. I read the plan, the A4 ruling, buildScene.ts (camAt, camAt4, marks), buildAnimation.ts (BUILD_TIMING, BUILD_CAMERA, ENGINE_NUMBERS), buildFrame.ts, BuildAnimation.tsx, sampleScene.ts, scene.parity.json consts and the mock's MOTION and SIZE blocks. I ran no database read, test or generator. Fields: this card shows no report field, and the plan says so (M4, line 523). So I applied the question to the loader, landing and motion frames it puts on screen. Unrun measurements are marked UNVERIFIED.

### reality-check#1 MED: the plan says the loader camera is unchanged but never states the visible change from the engine rows, and it re-pins by measurement
The camera arithmetic does match. The old camAt (buildScene.ts:381-388) gives fy = 0.672 x 424 / 440. The engine camAt4 (:1445-1459) uses py = pinY x 424 and fy = py / Hn. With Hn = PV.H = 440 the two are the same number. The stops [116,130,90,70,40,10,0,100] and scales [6.5,9,6.7,5.5,4.7,6.6,8,6.7] equal the old BUILD_STOPS and restScales (buildAnimation.ts:422 and :84-91). The pre-option blend is the same (it is lerped in points and divided by Hn). So I find no camera change at rest. The ruling (A4 :86) expected "loader frames will visibly change", and the plan (4.2, line 96) correctly says the camera does not.

The piece rows are what changes. The plan expects the pins to "move": S11 firstInAt [240,600,400,500,560,520,0,240] and the titles (plan :197, :200), S12 grow, :239 sample sizes [3184,...,3484], and S14. It sets them "measured at the red run", with the old values kept only as comments. It never says what a viewer sees. Label swap times follow firstInAt, and the counter's sample values follow sampleOf. Both are on screen, so both are visible changes.
Change asked: in C2, record each old value and its new value in a before/after table in the red evidence and the commit message. Say in section 4.2 that the camera is identical and that label and title times and illustrative counter samples move. Do not accept a pin that only reflects what the engine produces. Judge each moved pin against the mock engine's rows.

### reality-check#2 LOW: the loader marks add up, and one derived number is not pinned
T_FOLD = 7000 + 8 x 3450 = 34,600 (buildScene.ts:63). T_READY = 34,600 + 1,250 = 35,850 (buildAnimation.ts:34). Engine STORY_MS = 35,850 + 420 + 2,500 = 38,770 (buildScene.ts:778). HOLD_AT = 34,600 - 320 = 34,280. HOLD_MS = 35,000 + 300 - 34,280 = 1,020. 38,770 + 1,020 = 39,790. All of this agrees with scene.parity.json consts (T_FOLD 34600, T_READY 35850, STORY_MS 38770) and with the plan's :281 pin.
The tail of the story is T_FOLD to STORY_MS = 4,170 ms in both the old and new engine. The hold sits at HOLD_AT and shifts only what comes after it. Nothing changes.
Change asked: add one assertion that STORY_MS equals E.marks().STORY_MS + (list.end + list.beat - (T_FOLD - fold.clear)), so a retune of list.end cannot silently desync the hold from the engine's marks. The plan derives it in code but pins only 39790.

### reality-check#3 MED: o9 to o13 under the plan do not match the mock's state, and no ruling or note says so
Real lots can get 13 options, but the engine has 8 model rows. hasModel (sampleScene.ts:26-31) and the plan (sections 1.4 and 4.5, line 568) draw nothing for o9 to o13. The cover cell draws thumbSVG(0), the existing house. On the phone and the landing a real lot with a renovation option gets no build step and no model for it. That is the same as today. The mock v34 does play a renovation loader (v34.html:1630 and :3647, RENO rows replacing the eight options), so this card's screen differs from the mock for those lots. The plan defers this to task-537 and task-568, but the D2 notes are only "owed".
Change asked: put in the plan's reality section one line: "o9 to o13 draw the existing house on the loader and the landing, which differs from mock v34's renovation loader until task-537". The task-537 and task-568 notes must go on the cards before the fold, not after.

### reality-check#4 LOW: stage size and the small-phone test
The loader stage is a fixed 358 x 440 view box (PHONE_VIEW) and scales with the stage width. The camera is passed Hn = PV.H, so there is no live stage height input. The mock's SIZE table (v34.html:3310-3318, Shorter below 770, Standard, Large from 900, narrow 0.92 under 375) sets text and bubble sizes, not model scale. The model scale and position therefore stay plausible on small and large phones, the same as today. The plan ports SIZE and tests SIZE.of at 9 heights and widths. It does not test the loader camera at more than one stage size. The stage height does grow at the fold (stageGrowOf), but the view box stays at 440.
Change asked: add one camAt assertion at Hn 440 against another Hn, for example 480, showing that fy x Hn is constant. That pins the "held in points from the top" rule. Also state in the plan that SIZE has no caller on screen until task-564 or task-568.

### reality-check#5 LOW: landing numbers are declared illustrative, but the visible mid-build counter moves
sampleScene.ts:1-2 declares the file illustrative. The test pins 4,137 (:650) and 5,420 (:679, :712). They are the committed sample's figures, shown at the end of an option's window. They come from sample data and do not depend on the engine, so they should not change. The plan's rule (4.5) keeps the web timing (each 2400) and maps it to the engine's 3450 at a factor of 1.4375. The engine's longest landing is 3000 ms, which is 2087 ms of web time, inside the 2400 ms window (checked: 3000 x 2400 / 3450 = 2087). The mid-build counter and label values do change, because the engine's landAt and sample sizes replace the old ones. The final numbers a visitor sees stay the same. The plan flags the subset approximation (T13: o6 to o8) but not that the landing runs the camera 1.44 times faster than the phone loader.
Change asked: add the 1.44 time compression to the plan's section on the landing as a visible change, and keep the assertion on the end-state numbers 4,137 and 5,420 only.

### reality-check#6 MED: motion frames do not cover the real limits a phone loader hits
The mock ceilings are turn 55 deg/s, turnAcc 110, place 220 px/s at 390, placeAcc 520, scale 40 percent/s, scaleAcc 100, grow 14 m/s, minMove 300, knot thresholds 2, 3 and 8, guardWindow 900 and noSpin (v34.html:3297-3308). The plan's tracks M1 to M8 reach turn, place and scale. M1 is 45 deg/s, M2 is 40.5 percent/s, M3 is too fast and gives f > 1, and M5 is too fast and cuts small. They are synthetic, with no City laneway or trial data, and they are free of RR-1251. Not covered:
- grow (14 m/s) has no case.
- guardWindow (900 ms) has no pair of moves close enough to test it.
- noSpin has no case, though it is a renovation rule.
- There is no turn-acceleration-limited case, one where the ceiling rather than the speed binds.
- No track runs at the real loader's scale: 8 turns, 3450 ms each, stops 116 to 100, hold 400. M7, the longest, is 4,000 ms against a real story of about 38,770.
Change asked: add M9, an 8-option locked track using BUILD_CAMERA_V4 stops, scales and the 3450/400 timing. Also add one guardWindow case, with two moves under 900 ms apart, and one grow case, or state that grow is covered only through imported rowFix and is not exercised. Say which limits are untested.

### reality-check#7 NIT: Reduce Motion and a failed frame are the same as the app shows today
Reduce Motion goes through stillFrameOf (buildFrame.ts:331-337) at camAt(sceneAt(STORY_MS)). The still frame draws no model (wrap('')) and the cover shows. The rest scale (6.7 at option 8) is the same with the new camera. A throw in the engine at frame time goes to the existing try/catch and onFailed (BuildAnimation.tsx:168-178). Nothing changes. The landing's calm path is unchanged and tested.

Held with no finding:
- The loader marks (T_FOLD 34600, T_READY 35850, engine STORY_MS 38770, hold 1020, list end 35000, STORY_MS 39790) add up at this head.
- The camera rest frames match: pin base 424, Hn 440, the same stops and scales.
- The no-report-field claim is correct, with no schema or data gap to check.
- The motion frames use no trial data. The LOT_STEPS and sample labels are declared illustrative.
- Reduce Motion and a failed frame behave as they do today.

UNVERIFIED: the measured pin values after the move; that a real lot's engine-row timing equals the plan's expectation; the web subset behaviour at runtime.

STATUS: complete