# AGENT.md

This is a lightweight, web-based Visual Novel application. The project prioritizes speed, simplicity, and a clean UI/UX that matches the original Kite App design.

- Vanilla JavaScript only: Do not suggest or install any external libraries or frameworks.
- Web Components: Use standard Custom Elements (`window.customElements.define`) for modular UI parts.
- Utility First: Use Tailwind CSS classes for all styling. Ensure they are compatible with the `@source inline(...)` pattern used in the project's `style.css`.
- Code Style: Use clean, readable JavaScript with simple English comments. Try to solve the issue with as little as changes as possible.
- Do not introduce complex build steps or node_modules unless explicitly requested.
- Avoid heavy assets; keep the performance snappy for mobile-web viewing.
