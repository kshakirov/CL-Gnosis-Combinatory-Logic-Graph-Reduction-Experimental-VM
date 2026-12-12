import {initWasm,wasm, objectPoolBase} from "./wasm_lib.js"

const nodeToDomMap = new Map();
let root;
let page_root;
import {navigate, routeCurrentUrl} from "./router.js"
async function run() {
    await initWasm();
    root = document.getElementById('app');
    page_root = wasm.get_active_page_root();
    routeCurrentUrl();
}




run().catch(console.error);
