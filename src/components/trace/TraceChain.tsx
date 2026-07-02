"use client";
import React from "react";
import { TraceNode } from "@/lib/services/batchService";
import { Package } from "lucide-react";

const BATCH_TYPE_LABEL: Record<string, string> = {
  PRODUCTION: "Sản xuất",
  HARVEST: "Thu hoạch",
  PROCESSING: "Chế biến",
  PACKAGING: "Đóng gói",
  DISTRIBUTION: "Phân phối",
  RAW_MATERIAL: "Nguyên liệu",
};

function NodeItem({ node, childrenKey }: { node: TraceNode; childrenKey: "sources" | "derived" }) {
  const children = (node[childrenKey] as TraceNode[]) || [];
  return (
    <li className="relative pl-6">
      <span className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full bg-brand-500" />
      <span className="absolute left-[4px] top-4 h-full w-px bg-gray-200 dark:bg-gray-700" />
      <div className="mb-3 rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-brand-500" />
          <span className="font-medium text-gray-900 dark:text-white">{node.batch?.batchCode}</span>
          <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
            {BATCH_TYPE_LABEL[node.batch?.batchType] || node.batch?.batchType}
          </span>
        </div>
        {(node.batch?.quantity !== undefined) && (
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Số lượng: {String(node.batch?.quantity)} {node.batch?.unit || ""}
          </p>
        )}
      </div>
      {children.length > 0 && (
        <ul className="ml-2">
          {children.map((c, i) => (
            <NodeItem key={i} node={c} childrenKey={childrenKey} />
          ))}
        </ul>
      )}
    </li>
  );
}

export function TraceChain({
  nodes,
  childrenKey,
  emptyText = "Không có dữ liệu",
}: {
  nodes: TraceNode[];
  childrenKey: "sources" | "derived";
  emptyText?: string;
}) {
  if (!nodes || nodes.length === 0) {
    return <p className="text-sm text-gray-400">{emptyText}</p>;
  }
  return (
    <ul className="space-y-1">
      {nodes.map((n, i) => (
        <NodeItem key={i} node={n} childrenKey={childrenKey} />
      ))}
    </ul>
  );
}
