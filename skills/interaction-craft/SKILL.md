---
name: interaction-craft
description: Use this skill across apps, games, and concurrent systems to turn interaction vocabulary into concrete designs and acceptance tests. Trigger for interaction polish, UX audits, game feel, perceived responsiveness, async state, and concurrency reasoning.
---

# Interaction craft

Name the problem before choosing a technique. Identify the user's action, next decision, immediate feedback, and what must remain true. Pick the smallest applicable concept and write a repeatable before/after check. Preserve the project's visual language.

## Game feel

- **Coyote time** allows a narrowly timed action after its apparent window closes, such as jumping just after leaving a ledge. Test inputs just inside and outside the grace window.
- **Hitstop** briefly pauses selected animation or simulation at contact. Test that input buffering and timers behave as intended.
- **Impact frame** makes a moment of contact visually distinct for one or a few frames. Use contrast and silhouette and check reduced-motion presentation.

## Product interaction

- **Perceived latency** is how long an action feels like it takes. Give immediate acknowledgement and measure time to meaningful feedback separately from completion.
- **Optimistic UI** previews a server mutation before confirmation. Reconcile on success, roll back or offer recovery on failure, and label pending irreversible operations clearly.
- **Graceful degradation** preserves useful work when a dependency fails. Keep user input, show what is unavailable, and provide a retry when it can help.
- **Progressive disclosure** shows secondary detail where and when it becomes relevant. Test that the primary path stays visible and returning preserves context.
- **Information scent** is the clue a label or result gives about what comes next. Prefer specific action labels and familiar identifiers, such as a ticker paired with its issuer name.

## Guarantees and edge cases

- **Liveness** means the system eventually makes the promised progress under its stated assumptions. Check success, failure, cancellation, and retry.
- **Deadlock freedom** means concurrent work cannot get stuck waiting cyclically. It alone does not guarantee that each participant avoids starvation.
- **Linearizability** means each operation appears to take effect at one instant between invocation and response, respecting the real-time order of non-overlapping operations. Test overlapping operations and late responses.
- **Vacuously true** describes a universal claim that passes because there are no qualifying cases. Verify the scenario contains data or actions before trusting the assertion.

## Apply and verify

1. Walk the real flow with keyboard and pointer at the app's normal size. Identify the moment where feedback, orientation, or progress breaks.
2. Make feedback local and immediate. For example, offer catalog-backed ticker matches below the basket input, show the exact token symbol, and move focus to the weight only after the user selects.
3. Check interruption and partial failure. Exercise fast repeated actions, a stale response, a narrow viewport, reduced motion when relevant, and an empty result that would otherwise pass trivially.
4. Report the observable change, the invariant checked, and any paths you did not verify.
