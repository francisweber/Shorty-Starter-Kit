# Starter Kit architecture

## Ownership and layout

Shorty Core owns the component contract, registration, Twig rendering, validation, the installer, the shared Grid Foundation and the production build. The Starter Kit supplies reusable components, neutral design values and development examples. After installation, the project owns its copies.

The shared Grid Foundation comes entirely from Core. Projects configure container widths, tracks, gaps and breakpoints in their Core foundation. The kit components manage their internal layout and adapt to the width they receive. A project can place them in any suitable container. The showcase wrapper can place examples on the project grid so the Inspector can measure it.

## Installation and ownership

The Core CLI reads a local kit checkout. The catalog lists resources and resolves dependencies transitively. Slider requires Button, and Button requires Icon. Use `--dry-run` with the same selection to review target files, dependencies and conflicts before installing. [Quickstart](../README.md#install) · [Installation contract](https://github.com/francisweber/Shorty-Core/blob/cf8ce51e8b3c9bf7b135e9b4502effd531ccb7e5/docs/08-starter-kit-installation.md)

With the Core Foundation in place, the installer seeds missing or untouched design-value targets. It appends spacing tokens after the untouched Core grid map in `_variables.scss` and initializes `_colors.scss` and `_typography.scss`. Custom values and grid configuration stay in the target project. The installer reuses identical components and their identical resources. It skips an entire conflicting component and any dependent component that needs it. A conflict in a design-value file protects that file while unrelated resources may still be installed. Review the report even when the command exits successfully.

## Rendering and isolation

Components follow the Core contract. A registered directory contains a Twig template, SCSS and JSON metadata with a JSON Schema. JavaScript is optional. Only components rendered by a page contribute their resources. The kit favors native controls and browser APIs. [Component contracts](COMPONENTS.md)

The generated Component Page uses the same component templates with page-local example data. The Inspector controls visibility and viewport width and checks supported Foundation grids. Production output excludes the generated Component Page, Inspector and preview-only resources. A production rebuild replaces the previous output, including development artifacts left by a dev build. `--component-css` keeps the standard bundle and additionally exports component CSS files under `dist/assets/` for reuse.

## Updating an existing project

Installation copies sources once. It does not synchronize, migrate or update an existing project. Keep the project's Core pin and local changes under version control. To adopt a newer kit version, compare sources and tokens in a separate checkout, merge only the changes you want, then validate, review the Component Page and rebuild your project.

Version 0.2.1 updates the recommended public Core pin to 2.2.0. Projects can keep their existing Core pin, installed kit sources and routes. The new `index.html` and `404.html` defaults come from Core initialization for fresh projects.

Version 0.2.0 preserves the data contracts of the seven 0.1.0 components. Its styling changes affect projects that explicitly adopt the new sources or design values. That version introduced Slider. When an older Button or Icon already exists, that copy may be a conflict even if its JSON schema is compatible. The installer compares the component sources and associated resources. Review and reconcile the existing files manually before installing Slider. [Compatibility and maintenance](ROADMAP.md)
