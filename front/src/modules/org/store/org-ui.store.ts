import { create } from 'zustand';

type OrgUIState = {
  selectedNodeId: string | null;

  expandedMap: Record<string, boolean>;

  flowNodes: any[];
  flowEdges: any[];

  drawerOpen: boolean;

  setSelectedNode: (id: string | null) => void;
  toggleExpanded: (id: string) => void;

  setFlow: (nodes: any[], edges: any[]) => void;

  setDrawerOpen: (v: boolean) => void;
};

export const useOrgUIStore = create<OrgUIState>((set) => ({
  selectedNodeId: null,

  expandedMap: {},

  flowNodes: [],
  flowEdges: [],

  drawerOpen: false,

  setSelectedNode: (id) => set({ selectedNodeId: id }),

  toggleExpanded: (id) =>
    set((state) => ({
      expandedMap: {
        ...state.expandedMap,
        [id]: !state.expandedMap[id],
      },
    })),

  setFlow: (nodes, edges) =>
    set({
      flowNodes: nodes,
      flowEdges: edges,
    }),

  setDrawerOpen: (v) => set({ drawerOpen: v }),
}));
