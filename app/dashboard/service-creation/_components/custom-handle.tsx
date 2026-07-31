"use client";

import { Handle, useNodeConnections } from "@xyflow/react";

// Cyan connection handle, optionally capped at `connectioncount` links.
const CustomHandle = (props: any) => {
  const connections = useNodeConnections({
    handleType: props.type,
    handleId: props.id ?? undefined,
  });

  return (
    <Handle
      isConnectable={
        props.connectioncount ? connections.length < props.connectioncount : true
      }
      style={{
        width: 9,
        height: 9,
        background: "#00E5FF",
        border: "1px solid #06080D",
        ...props.style,
      }}
      {...props}
    />
  );
};

export default CustomHandle;
