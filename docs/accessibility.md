# Accessibility and input

ArcAtlas combines a visual canvas with ordinary labels, menus, fields and buttons. Keyboard support differs by task. It is not accurate to call the whole editor keyboard-operable or independently accessibility certified.

| Need | Path |
| --- | --- |
| Find an action without scanning menus | Use the command palette with Ctrl+K, Cmd+K or / when focus is not in a text field; close with Esc. |
| Review the story without tracing the map line | Open Reader. It presents the selected route as a chapter sequence with labels and supported nearby context. |
| Step a presentation | Use the on-screen controls or the arrow/Page keys. Home resets and End reveals all when focus is not on a form control. |
| Place or accurately reposition markers | Use the editor's pointer workflow. Test your actual input device; double-click is the primary placement action. |
| Share a less visually dependent output | Inspect Reader HTML or print, keep meaningful scene labels and notes, and don't rely on route color or fog in isolation. |

Manually verify focus order and focus return in editor menus and Reader, narrow-screen scroll and visibility, native controls at enlarged text size, and the instructions for drag/placement. Confirm that modal and presentation shortcuts don't override a text field. This is a review checklist, not a claim all combinations passed. Use [Support](../SUPPORT.md) to report a specific inaccessible task and whether your workflow is blocked.

## Review a route without relying on the map alone

Use short, unique scene labels, then write each scene's main point as text. If two routes have similar colors, give them names that explain the difference rather than naming them by color. Preview Reader with the active route before sharing it. Reader makes the scene order available without tracing the path, but it is not an equivalent way to create or reposition a point.

## Review by task, not by screen

| Task | Try | Document separately if blocked |
| --- | --- | --- |
| Find a command | Tab from the editor, use the palette accelerator outside a text field, and dismiss with Escape | Unexpected focus movement, a shortcut that conflicts with an assistive tool, or a destination with no visible focus |
| Review an existing story | Open Reader, navigate the controls and headings, then close it | Chapter order, whether focus returns to a useful control and any status that is only conveyed visually |
| Progress a presentation | Use on-screen controls and compare arrow/Page key behavior after leaving a text field | Whether advancing changes something perceivable beyond line color, opacity or fog |
| Place or move an exact point | Test the intended pointer or touch setup; placement relies on the canvas interaction | Whether completing the edit required a precision gesture with no equivalent control |
| Read at narrow width or high zoom | Review editor controls and Reader output using the chosen browser zoom and text scale | Loss of key actions, trapped scrolling, clipped labels or an inaccessible panel close button |

When reporting a problem, describe the task, focus or pointer path, expected outcome, observed result and whether there is a workaround. Browser, zoom and assistive technology details help when relevant, but personal accessibility information isn't required. Use sample data or the [route fixture](../testdata/fixtures/route-with-helper.plotmap.json).
