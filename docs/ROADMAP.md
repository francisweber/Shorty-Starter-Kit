# Starter Kit roadmap

## Version 0.2.1

This compatibility and documentation release updates the public Shorty Core pin to 2.2.0. The kit sources and component contracts are identical to 0.2.0. Existing projects can continue using their installed copies without migration or reinstallation. [Quickstart](../README.md#install)

## Version 0.2.0

The kit includes Button, Icon, Input, Textarea, Select, Checkbox and Radio from 0.1.0. Their data contracts remain compatible. The revised styles use a restrained palette with a teal Primary accent, neutral surfaces and visible focus and error states. The kit removes its earlier radius defaults for buttons and fields and its decorative quote border. Corners, brand colors and other design choices belong to the project.

Slider is new. It combines native Scroll Snap with lightweight JavaScript, arrow controls, optional pagination and reduced-motion support. It accepts both registered component instances and project Twig partials. The release aligns the two slide ID fields with the public Core validator. [Slider contract](COMPONENTS.md#slider)

Projects already using 0.1.0 keep their installed copies. Review changes manually before replacing any local component sources or design values. Older Button or Icon copies can block Slider installation until their source and preview resources are reconciled. [Manual updates](ARCHITECTURE.md#updating-an-existing-project)

## Maintenance

Keep the kit small and verify installation, build, preview and keyboard behavior when updating the pinned Core commit. Add a component when a concrete project need warrants it and existing composition falls short. New interactions should use native browser APIs and vanilla JavaScript where practical. The kit keeps the visual baseline restrained so projects can apply their own design.
