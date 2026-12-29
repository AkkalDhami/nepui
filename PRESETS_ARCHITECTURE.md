# nepui preset architecture

## One source of truth

`packages/presets` is the shared engine for the docs UI and CLI. It owns the
available bases, themes, radii, densities, shadows, the compact codec, and CSS
token generation.

- `src/data.ts` defines `ThemeState` and all preset options.
- `src/generate.ts` encodes/decodes presets and generates token CSS.
- `src/index.ts` exposes the public API.

The docs re-export this package from `apps/docs/lib/theme-generator`, while the
CLI imports it directly. The CLI build bundles the private package, so published
users do not need to install `@nepui/presets`.

## Compact codes

A code such as `n3HremVE` is a version prefix (`n`) followed by a base62-encoded
safe integer. It is reversible encoding, not hashing or encryption.

| Field | Bits | Offset |
| --- | ---: | ---: |
| Base | 3 | 0 |
| Theme | 5 | 3 |
| Custom RGB | 24 | 8 |
| Radius | 3 | 32 |
| Density | 2 | 35 |
| Shadow | 2 | 37 |
| Tint | 1 | 39 |

`encodePreset()` converts each option to its array index and packs the fields.
`decodePreset()` validates the version, range, and reserved values before
rebuilding `ThemeState`. Invalid input returns no state. Legacy `np1.*` values
are decoded for compatibility and re-encoded into the canonical compact form.

## CSS generation

`tokenMap(state, mode)` derives colors and shape tokens for light or dark mode.
It also chooses a readable primary foreground using WCAG contrast.
`fullCss(state)` emits three blocks:

1. `:root` for light mode.
2. `.dark, [data-theme="dark"]` for explicit dark mode.
3. `prefers-color-scheme: dark` for OS-level dark mode.

`overridesCss(state)` emits only values that differ from the default theme.

## End-to-end flow

```text
Create page controls
  -> ThemeState
  -> encodePreset()
  -> URL ?preset=n... / dialog code / CLI --preset n...
  -> decodePreset()
  -> tokenMap() / fullCss()
  -> preview or project tokens.css
```

The Create page persists the compact code in the URL and localStorage. Its
**Get code** dialog can copy the code, copy a target-specific CLI command, or
apply another valid code to the current theme.

The CLI validates `--preset` before prompts, network requests, dependency
installation, or writes. It then generates CSS offline and uses the existing
safe installer and conflict handling:

- React: `<src>/components/nepui/tokens.css`
- HTML: `<src>/styles/tokens.css`

The canonical code is stored as optional `preset` metadata in `nepui.json`.
Without `--preset`, initialization keeps the existing registry-token behavior.

## Compatibility and tests

The version prefix allows future formats to evolve without confusing old codes.
Unknown indexes and malformed values fail closed. Tests cover stable codes,
round trips, invalid input, legacy migration, generated CSS, contrast, CLI
option registration, target paths, config validation, and offline generation.
