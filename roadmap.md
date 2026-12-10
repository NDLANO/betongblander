# Design-system setup

- [x] Load the attached theme with local fonts and static-build font aliases.
- [x] Replace the previous UI library with attached buttons and feedback, preserving mixing and copyright behavior.
- [x] Verify both languages, keyboard use, narrow screens, tests, lint, and current preview build.

Validation: 320, 782, and 1280 px browser flows pass on both languages, including successful mixing, counting, retry focus, copyright dialog, axe, and local-only network requests. The production static build and a physical screen-reader listening test were not run this turn.

Scope: no changes to recipe rules, classification, text, or result counting. The copyright dialog uses native HTML because the attached system has no dialog component. Vendor files remain untouched.
