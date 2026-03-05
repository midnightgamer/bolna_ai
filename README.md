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

## Project Goal

Build a lightweight flow editor (similar to tools like Zapier/n8n) where users can:

- add and organize nodes on a canvas
- connect nodes with condition-based transitions
- edit node/edge properties in a sidebar
- view and export live JSON schema

## Current Milestone Status

### Milestone 1: Foundation

Implemented:

- App shell layout with header and action area
- Three-pane structure: Canvas, Node Sidebar, JSON Preview
- Placeholder components for each pane

Pending to fully close Milestone 1:

- Add one static mock node/edge representation (text or simple card)
- Add brief scope lock section (must-have vs bonus) in this README

## Scope Lock (Planned)

### Must-Have

- Canvas interactions: add, drag, connect, delete
- Node editor sidebar
- Live JSON preview
- Inline validation errors

### Bonus

- JSON import
- Disconnected node warnings
- Advanced keyboard shortcuts

## Proposed Data Schema

```ts
interface FlowPosition {
	x: number;
	y: number;
}

interface FlowNode {
	id: string;
	description: string;
	isStart: boolean;
	position: FlowPosition;
}

interface FlowEdge {
	id: string;
	source: string;
	target: string;
	condition: string;
}

interface FlowState {
	nodes: FlowNode[];
	edges: FlowEdge[];
}
```

## Milestone Plan

1. Foundation UI + schema lock
2. Reducer/state management for nodes and edges
3. Canvas integration and interactions
4. Sidebar editing for selected node and outgoing edges
5. Validation engine with inline errors
6. JSON serialization, copy, and download
7. Final polish and interview prep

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

## Interview Talking Points

- Why TypeScript: safer refactors and better state contracts.
- Why reducer pattern (planned): centralized graph mutation logic.
- Why split components: cleaner separation between canvas, editing, and export concerns.
