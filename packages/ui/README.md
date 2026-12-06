# Shared UI conventions

Import individual components through their package subpaths. Components remain server-compatible unless interactivity needs an explicit client boundary.

- Button: native button; defaults to type=button. Set type=submit intentionally. busy disables repeated actions and exposes aria-busy; callers provide useful busy text.
- TextField: requires a unique stable id and label. Optional hint/error are associated with the input; errors never depend on color alone. Callers own validation and state.
- Container: layout width and responsive gutters only; does not choose a landmark.

Use semantic tokens, native HTML props and accessible names. Add tests for meaningful behaviors, not snapshots of implementation. No business data, permissions or API calls belong here.
The initial controls are a foundation, not the full design-system catalogue. Dialogs, navigation, tables and domain components await approved designs.
