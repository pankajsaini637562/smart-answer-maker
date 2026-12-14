# Project architecture
- Extend CBT in its own pages and domain helpers, leaving personal OMR workflows separate so exam administration cannot alter personal tests.
- Store CBT approval and authorization server-side and resolve roll-number sign-in through the cbt-auth function, never through a public email lookup, to protect account identifiers.
- Parse question CSVs with Papa Parse and validate again in the transactional import RPC, so malformed imports cannot leave partial papers.
- Admit cards use immutable versioned snapshots and scoped database reads; regenerated cards revoke earlier references to keep verification authoritative.
- This project shares one Cloud environment; independent deployment and account linking are documented prerequisites, not implied by client-side adapters.
- Keep theme colors and font roles centralized in global CSS and Tailwind; load webfonts in the document head so every page inherits the theme without remote CSS imports.
- Retire app features through the centralized path gate before mounting their pages, removing navigation and sitemap entries while preserving stored data and existing backend permissions.

- Apply visual upgrades through shared HSL tokens, CSS presentation classes and UI primitives; leave handlers, data queries, routes and permissions unchanged to preserve working workflows.
- Decorative product artwork must be aria-hidden and non-interactive, with reduced-motion fallbacks, so visual polish cannot imply new capabilities or obscure controls.
