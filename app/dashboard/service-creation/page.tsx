"use client";

import { useCallback, useState } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
  MarkerType,
  type Node,
  type Edge,
  type Connection,
  type XYPosition,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Workflow, Info, Save, Check, FolderOpen, FilePlus, X } from "lucide-react";

import { useTheme } from "@/components/theme-provider";
import { addService, useServices, useHydrateServices, type SavedStep, type Service } from "@/lib/services";
import { nodeTypes } from "./_components/nodes";
import CustomEdge from "./_components/custom-edge";
import Toolbar from "./_components/toolbar";

const edgeTypes = { customEdge: CustomEdge };

const initialNodes: Node[] = [
  {
    id: "1",
    type: "start_node",
    position: { x: 120, y: 80 },
    data: { title: "Start", type: "start_node" },
  },
];

function Canvas() {
  const { theme } = useTheme();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const { screenToFlowPosition } = useReactFlow();

  const savedServices = useServices();
  useHydrateServices();

  const [serviceName, setServiceName] = useState("");
  const [saved, setSaved] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [nameError, setNameError] = useState(false);

  // Serialize the canvas into an ordered step list by walking the edge chain
  // from the Start node (preview nodes aren't edge-linked, so they're skipped).
  // Each step keeps its node type + full config so it can be re-loaded later.
  const buildSteps = useCallback((): SavedStep[] => {
    const start = nodes.find((n) => n.type === "start_node");
    if (!start) return [];
    const adj: Record<string, string[]> = {};
    for (const e of edges) (adj[e.source] ??= []).push(e.target);
    const steps: SavedStep[] = [];
    const seen = new Set<string>();
    let cur: string | undefined = start.id;
    while (cur) {
      const next: string | undefined = (adj[cur] ?? [])[0];
      if (!next || seen.has(next)) break;
      seen.add(next);
      const node = nodes.find((n) => n.id === next);
      cur = next;
      if (!node || !node.type || node.type.endsWith("_preview") || node.type === "start_node") continue;
      steps.push({ nodeType: node.type, data: (node.data ?? {}) as Record<string, unknown> });
    }
    return steps;
  }, [nodes, edges]);

  const stepCount = buildSteps().length;
  const nameValid = serviceName.trim().length > 0;

  const handleSave = () => {
    if (stepCount === 0) return;
    if (!nameValid) {
      setNameError(true);
      return;
    }
    setNameError(false);
    addService({
      id: `svc-${Date.now()}`,
      name: serviceName.trim(),
      steps: buildSteps(),
      source: "builder",
      createdAt: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  // Re-open a saved service onto the canvas: Start → one node per step, chained.
  const loadService = (svc: Service) => {
    const startNode: Node = { id: "1", type: "start_node", position: { x: 160, y: 60 }, data: { title: "Start", type: "start_node" } };
    const stepNodes: Node[] = svc.steps.map((s, i) => ({
      id: `ld-${Date.now()}-${i}`,
      type: s.nodeType,
      position: { x: 160, y: 60 + (i + 1) * 180 },
      data: { ...s.data },
    }));
    const all = [startNode, ...stepNodes];
    const eds: Edge[] = [];
    for (let i = 0; i < all.length - 1; i++) {
      eds.push({
        id: `e-${all[i].id}-${all[i + 1].id}`,
        source: all[i].id,
        target: all[i + 1].id,
        sourceHandle: "source",
        targetHandle: "target",
        type: "customEdge",
        markerEnd: { type: MarkerType.ArrowClosed, color: "#00E5FF" },
      });
    }
    setNodes(all);
    setEdges(eds);
    setServiceName(svc.name);
    setShowSaved(false);
    setNameError(false);
  };

  // Clear the canvas to a blank Start node to begin a new service.
  const newCanvas = () => {
    setNodes([{ id: "1", type: "start_node", position: { x: 160, y: 60 }, data: { title: "Start", type: "start_node" } }]);
    setEdges([]);
    setServiceName("");
    setShowSaved(false);
    setNameError(false);
  };

  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((eds) =>
        addEdge({ ...connection, type: "customEdge", markerEnd: { type: MarkerType.ArrowClosed, color: "#00E5FF" } }, eds)
      ),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;
      let data: Record<string, unknown> = {};
      try {
        data = JSON.parse(event.dataTransfer.getData("data"));
      } catch {}
      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      setNodes((nds) => nds.concat({ id: `${Date.now()}`, type, position, data }));
    },
    [screenToFlowPosition, setNodes]
  );

  // Keep a node's mobile preview glued 420px to its right as it is dragged.
  const onNodeDrag = useCallback(
    (_event: MouseEvent | TouchEvent, currNode: Node) => {
      const isPreview = currNode.id.includes("preview");
      const linkedId = isPreview ? currNode.id.replace("preview", "") : `${currNode.id}preview`;
      const position: XYPosition = {
        x: currNode.position.x + (isPreview ? -420 : 420),
        y: currNode.position.y,
      };
      setNodes((nds) => nds.map((n) => (n.id === linkedId ? { ...n, position } : n)));
    },
    [setNodes]
  );

  // Prevent linking a node to itself.
  const isValidConnection = useCallback(
    (c: Connection | Edge) => c.source !== c.target,
    []
  );

  return (
    <div className="relative flex-1 min-h-0">
      <ReactFlow
        colorMode={theme === "light" ? "light" : "dark"}
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeDrag={onNodeDrag}
        isValidConnection={isValidConnection}
        proOptions={{ hideAttribution: true }}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        minZoom={0.3}
      >
        <Background gap={20} size={1} color="#30363D" />
        <Controls className="!bg-card !border !border-border/60 !rounded-md [&_button]:!bg-card [&_button]:!border-border/60 [&_button:hover]:!bg-accent [&_button]:!text-foreground" />
        <MiniMap
          pannable
          zoomable
          className="!bg-card !border !border-border/60 !rounded-md"
          maskColor="rgba(6,8,13,0.6)"
          nodeColor="#00E5FF"
        />
      </ReactFlow>

      {/* save service + saved-services loader */}
      <div className="absolute left-4 top-4 z-10">
        <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/95 p-2 shadow-xl backdrop-blur">
          <input
            value={serviceName}
            onChange={(e) => {
              setServiceName(e.target.value);
              if (nameError) setNameError(false);
            }}
            placeholder="Service name…"
            className={`h-8 w-40 rounded-md border bg-transparent px-2.5 font-mono text-xs outline-none ${
              nameError ? "border-tactical-amber/60" : "border-input focus-visible:border-ring"
            }`}
          />
          <span className="font-mono text-[9px] tracking-wider text-muted-foreground tabular-nums">{stepCount} STEPS</span>
          <button
            onClick={handleSave}
            disabled={stepCount === 0}
            className="flex items-center gap-1.5 rounded-md bg-tactical-cyan px-3 py-1.5 font-mono text-[11px] font-bold text-black disabled:opacity-40"
          >
            {saved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
            {saved ? "Saved" : "Save Service"}
          </button>
          <div className="h-6 w-px bg-border/60" />
          <button
            onClick={newCanvas}
            className="flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1.5 font-mono text-[11px] text-foreground hover:bg-accent/40"
          >
            <FilePlus className="h-3.5 w-3.5 text-tactical-cyan" />
            New
          </button>
          <button
            onClick={() => setShowSaved((v) => !v)}
            className="flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1.5 font-mono text-[11px] text-foreground hover:bg-accent/40"
          >
            <FolderOpen className="h-3.5 w-3.5 text-tactical-cyan" />
            Saved ({savedServices.length})
          </button>
        </div>

        {nameError && (
          <p className="mt-1 pl-1 font-mono text-[9px] text-tactical-amber">Service name is required to save.</p>
        )}

        {showSaved && (
          <div className="mt-2 w-[300px] overflow-hidden rounded-lg border border-border/60 bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border/60 px-3 py-2">
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Saved Services</span>
              <button onClick={() => setShowSaved(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="max-h-[320px] overflow-y-auto p-1.5">
              {savedServices.length === 0 ? (
                <p className="px-2 py-3 text-center font-mono text-[10px] text-muted-foreground">No services yet.</p>
              ) : (
                savedServices.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => loadService(s)}
                    className="block w-full rounded-md px-2.5 py-2 text-left hover:bg-accent/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[12px] font-bold text-foreground truncate">{s.name}</span>
                      <span className="shrink-0 font-mono text-[9px] text-muted-foreground">{s.steps.length} steps</span>
                    </div>
                    <span className="font-mono text-[9px] text-muted-foreground">
                      {s.source === "builder" ? `saved ${s.createdAt}` : "seed"}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* toolbar rail */}
      <div className="absolute right-4 top-6 z-10">
        <Toolbar />
      </div>

      {/* empty hint */}
      {nodes.length <= 1 && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <Info className="mx-auto mb-2 h-5 w-5 text-muted-foreground/50" />
          <p className="font-mono text-[11px] text-muted-foreground/70">
            Drag task components from the right rail onto the canvas
          </p>
          <p className="font-mono text-[10px] text-muted-foreground/50">and link them from the Start node.</p>
        </div>
      )}
    </div>
  );
}

export default function ServiceCreationPage() {
  return (
    <div className="flex h-[calc(100vh-5rem)] -m-4 flex-col bg-background">
      {/* header */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/50 bg-card/40 px-4 md:px-6 backdrop-blur">
        <div className="flex items-center gap-3">
          <Workflow className="h-5 w-5 text-tactical-cyan" />
          <div>
            <h1 className="text-lg font-bold tracking-tight md:text-xl">Service Creation</h1>
            <p className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              Field-Worker Workflow Builder
            </p>
          </div>
        </div>
        <span className="hidden items-center gap-2 rounded-md border border-tactical-cyan/30 bg-tactical-cyan/10 px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider text-tactical-cyan sm:flex">
          <Workflow className="h-3.5 w-3.5" />
          CANVAS
        </span>
      </div>

      <ReactFlowProvider>
        <Canvas />
      </ReactFlowProvider>
    </div>
  );
}
