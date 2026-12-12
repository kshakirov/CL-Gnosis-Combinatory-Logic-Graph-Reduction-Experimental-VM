const NODE_SIZE = 16;
const TAG_OFFSET = 0;
const PAYLOAD_OFFSET = 12;
const LEFT_OFFSET = 4;
const RIGHT_OFFSET = 8;

const ATOM_NUMBER = 1;
const ATOM_STRING = 2;

let wasm;
let arenaBase;
let objectPoolBase;
let dirtyNodesBase;

export async function initWasm(){
const { instance } = await WebAssembly.instantiateStreaming(
        fetch('./arena.wasm')
    );

    wasm = instance.exports;
    wasm.init_arena();

    arenaBase = wasm.get_arena_base();
    objectPoolBase = wasm.get_object_pool_ptr();
    dirtyNodesBase = wasm.get_dirty_nodes_ptr();

}
export  {wasm, arenaBase, objectPoolBase, dirtyNodesBase};
export function bindNodes(scope) {
    nodeToDomMap.clear();

    for (const element of scope.querySelectorAll('[data-node-id]')) {
        const nodeId = Number(element.dataset.nodeId);

        if (!Number.isInteger(nodeId)) {
            throw new Error(`Invalid data-node-id: ${element.dataset.nodeId}`);
        }

        nodeToDomMap.set(nodeId, element);
    }
}

export function readNode(nodeId) {
    const offset = arenaBase + nodeId * NODE_SIZE;
    const view = new DataView(wasm.memory.buffer, offset, NODE_SIZE);

    return {
        tag: view.getUint32(TAG_OFFSET, true),
        payload: view.getUint32(PAYLOAD_OFFSET, true),
	left: view.getUint32(LEFT_OFFSET, true),
	right: view.getUint32(RIGHT_OFFSET, true)
    };
}

export function readString(poolOffset) {
    const objectOffset = objectPoolBase + poolOffset;
    const length = new Uint8Array(wasm.memory.buffer, objectOffset, 1)[0];
    const bytes = new Uint8Array(wasm.memory.buffer, objectOffset + 1, length);

    return new TextDecoder().decode(bytes);
}

export function renderNode(nodeId) {
    const element = nodeToDomMap.get(nodeId);

    if (!element) {
        return;
    }

    const node = readNode(nodeId);

    if (node.tag === ATOM_NUMBER) {
        element.textContent = String(node.payload);
    } else if (node.tag === ATOM_STRING) {
        element.textContent = readString(node.payload);
    }
}

export function flushDirtyNodes() {
    const count = wasm.get_dirty_count();
    const dirtyNodes = new Uint32Array(
        wasm.memory.buffer,
        dirtyNodesBase,
        count
    );

    for (const nodeId of dirtyNodes) {
        renderNode(nodeId);
    }

    wasm.clear_dirty_nodes();
}
