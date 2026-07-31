"use client";

import { useCallback } from "react";
import { useReactFlow } from "@xyflow/react";

// Spawn (or remove) the mobile-preview node paired with a config node. The
// preview node's id is always `${id}preview` and it sits 420px to the right.
export function usePreviewToggle(id: string, previewType: string, data: unknown) {
  const { setNodes, getNode } = useReactFlow();
  return useCallback(() => {
    const pid = `${id}preview`;
    if (getNode(pid)) {
      setNodes((nds) => nds.filter((n) => n.id !== pid));
      return;
    }
    const curr = getNode(id);
    setNodes((nds) => [
      ...nds,
      {
        id: pid,
        type: previewType,
        position: {
          x: curr ? curr.position.x + 420 : 100,
          y: curr ? curr.position.y : 100,
        },
        data: data as Record<string, unknown>,
      },
    ]);
  }, [id, previewType, data, setNodes, getNode]);
}

// Update a field on both the config node and its live preview, so the mobile
// preview stays in sync as the operator edits the component.
export function useNodeField(id: string) {
  const { updateNodeData } = useReactFlow();
  return useCallback(
    (name: string, value: unknown) => {
      updateNodeData(id, { [name]: value });
      updateNodeData(`${id}preview`, { [name]: value });
    },
    [id, updateNodeData]
  );
}
