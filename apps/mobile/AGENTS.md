# Mobile App Rules

- React Native + TypeScript.
- Hebrew RTL UI.
- No Redux.
- Jotai only for UI state.
- Component logic in hooks.
- Styles in external `.styles.ts` files.
- Native modules must be wrapped behind typed TypeScript interfaces.
- Do not import Firebase SDK directly in components.
- Do not use JavaScript timers for critical locked-screen guided workout behavior; use native module when implementing real execution.
