# Bolna AI Flow Builder

Single-page visual flow builder where users can create nodes, connect conditional edges, edit node details, and export a JSON schema.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS

## Setup

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Design Decisions

- **React + TypeScript**: Used for safer refactoring and stronger contracts for node/edge state updates.
- **React Flow**: Used for reliable node dragging, edge connections, and graph-style interactions instead of building canvas behavior from scratch.
- **Reducer-based state**: Flow state is managed via a reducer to keep graph mutations predictable and centralized.
- **Separation of concerns**:
	- `FlowCanvas` handles graph visualization and canvas interactions.
	- `NodeSidebar` handles node/edge editing UI.
	- `JsonPreview` handles serialization and export actions.
- **Live validation approach**: Validation runs against current flow state and surfaces inline errors for fields plus global errors for flow-level constraints.



## Folder Structure

```text
src/
	components/
		FlowCanvas.tsx
		NodeSidebar.tsx
		JsonPreview.tsx
	types/
		flow.ts
	App.tsx
	main.tsx
```