# Hide payment plans

- [x] Hide the “Choose Your Study Abroad Plan” page; old /pricing links return to the homepage without showing plan selection. Leave payment records and unrelated payment tools unchanged.
- [x] Browser checks at 390, 695 and 1280px confirm /pricing opens the homepage without plan selection, including after reload; compilation passed. No publishing or payment-data changes.

# Instant student document review updates

- [x] Rule: students see saved document approval or rejection on an open screen without refreshing; internal approval still must not imply university verification.
- [x] Enable student_documents live events with existing RLS unchanged; no review records, grants or policies were modified.
- [x] Add scoped INSERT/UPDATE refresh, burst coalescing, reconnect/focus/online recovery, fallback checks only when live updates fail, and cleanup. Re-fetch authorised rows rather than trusting event payloads. Prevent older requests from overwriting newer approvals.
- [x] Audit student Documents and staff-led NewApplication document metadata; connect both to live refresh. StudentOnboarding already subscribes and now receives events through the enabled publication. StudentProfile/registration/placement and SOP screens show completeness, uploads or saved statements, not review decisions; no status-display changes needed there.
- [x] Read review actions in AdminStudentDetail, StudentProfileSheet and AdminDashboard, and the live partner_review_student_document definition: they save decisions directly; no queued approval job delays the write. University review dialog saves directly too. No additional background job changes needed. Existing reviewer-side refreshes remain unchanged.
- [x] Three isolated phone/tablet/desktop browser checks receive actual WebSocket-format review events and change pending → approved → rejected without navigation/reload. All 37 focused update/review/upload tests and compilation passed.
- [ ] End-to-end delivery between real reviewer/student accounts and physical-phone acceptance remain unverified. The live-event publication is active on Lovable Cloud; frontend updates are preview-only, with no publishing.

# Document review attribution

- [x] Rule: a UniDoxia agent/staff review must never be presented as university verification; missing reviewer details must not imply university approval.
- [x] Correct student Documents labels using explicit reviewer identity and role; distinguish internal approval and confirmed university review without changing saved decisions or permissions.
- [x] Read other paths: AdminStudentDetail, StudentProfileSheet and AdminDashboard internal approval actions/labels; staff application document workspace; NewApplication document metadata and upload/review steps; university ApplicationReviewDialog/useExtendedApplication and document-request screens; agent student tools; student placement/readiness and admin queues. These use internal approval, generic verification, readiness, or request status—not false university verification. No additional edits required.
- [x] Read send-application-update and get-document-url function source: team review and access checking do not attribute internal verification to a university. Read the live partner_review_student_document definition: records reviewer identity; accepts staff or authorised partner review, so its verification flag alone does not prove university review. Live student_documents has no custom triggers; no background document notification trigger to change.
- [x] Passed 22 focused tests and three phone/tablet/desktop browser checks including reload with isolated internal and university review examples; compilation passed.
- [ ] Physical-phone and real-account acceptance remain unverified; no frontend publishing, live record changes or permission changes.

# Study-gap history saving

- [x] Rule: after entering a study-gap period, students must have a clear, reachable save action and know whether it saved.
- [x] Replace ambiguous “Add to history” with a primary mobile-width “Save history entry” action; show saving and saved feedback, prevent pending duplicate writes, retain the draft after failed saves.
- [x] Audit student Profile Education and registration Education/history: both use the corrected shared form. The no-gap answer saves immediately; secondary education and degree dialogs already have explicit save actions. Admin registration details are read-only and display saved history. Profile completeness and registration completion use saved history; the repository's coursefinder_profile_missing function validates stored history rather than saving drafts. No background job saves this history, and no permissions or live records were changed.
- [x] Passed four browser save/reload checks at 320, 390, 695 and 1280px with isolated sample responses, 104 focused tests and compilation.
- [ ] Real-account and physical-phone acceptance remain unverified; no publishing.

# Unread message shortcut

- [x] Replace the non-interactive Messages unread indicator with a keyboard-accessible control opening the first unread conversation in inbox order; preserve other unread threads and existing read behaviour.
- [x] Verify click and Enter navigation on phone and desktop using isolated responses; 13 focused tests cover five roles, multiple unread threads and no-unread state. Compilation passed.
- [x] Read the shared student/staff/agent/admin/university inbox routes, conversation row badges, sidebar badges, bell/notification navigation and notification trigger source: existing message links remain connected; no live records or permissions changed.
- [ ] Real-account acceptance and physical-device checks remain with Eric; no publishing.

# Reliable messaging and unread notifications

- [x] Correct administrator Messages entry; keep the communication centre available separately. Add previews, per-person unread counts, manual unread and navigation badges across student/agent/staff/admin/university layouts.
- [x] Scope subscriptions, refresh new conversations and reconnect history, preserve every historical thread, paginate long histories, distinguish sending/saved/failed messages and retry using stable message IDs.
- [x] Apply approved durable notification trigger/publication, caller-scoped inbox summaries, existing-thread reuse and private legacy unread helper; no RLS policies were widened or changed.
- [x] Actual student phone send/admin authenticated receive, immediate reply/student UI receive, real saved notifications, exact unread summaries, reload persistence, same-ID duplicate prevention, existing-thread reuse and anonymous/authenticated non-participant denial passed.
- [x] Pass 31 focused tests and 18 desktop/mobile interaction checks with isolated samples; compilation passed. Test messages were sent only between the authorised Eric Arthur accounts and retained with existing history.
- [ ] Full administrator interface acceptance awaits completion of its existing “One More Step” referral-source requirement. No account data was changed to bypass it; Eric will check the remaining interface acceptance.
- [ ] Physical-device keyboards, sign-out/sign-in acceptance and real-role UI checks beyond the authorised student account remain manual verification. No frontend publishing or new paid service.

# Messages visual polish

- [x] Streamlined inbox headings, compact conversation rows, unified desktop workspace, contact headers, message bubbles and rounded reply controls using existing design tokens.
- [x] Passed 18 interaction checks at 320/390/668/1280px with isolated sample messages, including keyboard-sized viewports and attachments; reviewed light/dark screenshots and passed 9 focused tests. Compilation passed. Real delivery and physical-device checks remain unverified; no publishing.

# Mobile messaging

- [x] Reproduced the reply box below the visible phone screen using isolated sample conversations.
- [x] Bound the shared inbox height and show selected phone conversations independently of dashboard prompts; retain back navigation and desktop panes.
- [x] Passed 18 browser checks at 320/390/668/1280px for reply visibility, back/reopen, simulated keyboard-sized screens, intercepted sending and attachment-menu access; 15 focused tests passed, including shared inbox access for five roles and history scrolling. Compilation passed. Physical-phone keyboards and real delivery remain unverified; no real messages or publishing.

# Student course browsing and staff-led applications

- [x] Hide My Applications and Payments in student navigation, including customised menu orders.
- [x] Remove student application actions from course cards, details, comparisons and university dialogs; retain adviser contact, browsing and staff application tools.
- [x] Passed 9 desktop/mobile/tablet browser checks with isolated student responses, 33 focused tests and compilation. Real-account and physical-device checks remain unverified; no publishing or live-data changes.

# Application-wide UI/UX refinement

- [x] Inventoried 156 route declarations and screened 452 TSX files; passed 377 width checks on 65 public and isolated role-specific screens at 320–2560px.
- [x] Refined shared forms, menus, modals, account pages, application pagination, dashboard landmarks and notification controls without changing business logic.
- [x] Passed 109 test files / 686 tests, compilation, production build and lint (0 errors, 65 warnings); checked Chromium, Firefox and WebKit.
- [x] Delivered the review report with a complete route inventory and actual before/after application-list screenshots; nothing published.

# Mobile layout refinement

- [x] Correct the education Add entry header and protect shared buttons from squeezing or clipping long mobile labels.
- [x] Passed 165 button/width checks across 17 public pages and 10 isolated dashboards; exercised education add/edit dialogs with long sample entries, without saving.
- [x] Reviewed button implementations across 269 source locations, including custom controls; corrected matching staff application, contact, university document/showcase and top-bar layouts.
- [x] Passed 16 additional width/button checks for admin users/messaging and university documents/showcase (181 checks across 31 screens total).
- [x] Ran 17 focused regression tests and confirmed compilation for the button changes.

- [x] Correct task-page nested gutters, task action wrapping and shared card/tab/table sizing.
- [x] Exercise task cards, profile tabs/dialogs and 10 dashboard screens with isolated browser responses: 46 width checks passed.
- [x] Recheck 17 public pages across seven widths (320–1280px): 119 checks passed without horizontal overflow.
- [x] Run 18 focused task, student-list, profile and layout tests; compilation passed.

- [x] Inspect shared spacing and capture public-page baselines.
- [x] Correct nested mobile gutters while preserving desktop layouts and workflows.
- [x] Verify all requested widths, interaction regressions and before/after screenshots.
- [ ] Full real-role workflow acceptance awaits representative authorised accounts/fixtures; the requester account returned to the homepage during a read-only admin-access check. Isolated samples passed; do not modify real accounts for QA.
- [ ] Physical iPhone/Safari, Android and branded Microsoft Edge checks require those devices/browsers; Chromium, Firefox and WebKit engine checks passed.