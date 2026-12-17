# Design-system setup

## Visningsknapp som i Bananfluer

- [x] Plasser designsystemets visningsknapp ved siden av © med begge målformer.
- [x] Test ny fane fra iframe, bevart språkvalg, fullskjerm og leserekkefølge.

Kontroll: 52 tester og lint bestod; forhåndsvisningen bygger uten feil. Tastatur, ny fane fra iframe, bevart språk, fullskjerm og copyrightdialog ble kontrollert i nettleser på bokmål og nynorsk (1143 og 320 px). Ny axe-kontroll og statisk produksjonsbygg ble ikke kjørt.

- [x] Load the attached theme with local fonts and static-build font aliases.
- [x] Replace the previous UI library with attached buttons and feedback, preserving mixing and copyright behavior.
- [x] Verify both languages, keyboard use, narrow screens, tests, lint, and current preview build.

Validation: 320, 782, and 1280 px browser flows pass on both languages, including successful mixing, counting, retry focus, copyright dialog, axe, and local-only network requests. The production static build and a physical screen-reader listening test were not run this turn.

Scope: no changes to recipe rules, classification, text, or result counting. The copyright dialog uses native HTML because the attached system has no dialog component. Vendor files remain untouched.
