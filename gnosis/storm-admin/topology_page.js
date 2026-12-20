import { navigate, routeCurrentUrl } from "./router.js";
import { readNode,readString,wasm } from "./wasm_lib.js";



function renderTopologyTemplate(atom){
     const tpl = document.getElementById("topology-page");
     let clone = tpl.content.cloneNode(true);
     const h2 = clone.querySelector('[data-role="h2-topology-name"]');
     const h3 = clone.querySelector('[data-role="h3-topology-id"]');
     const right_atom = readNode(atom.right);
     const topologyName = readString(right_atom.payload);
     const topologyId = atom.right;
     console.log(topologyName);
     h2.textContent = "Topology Name: " + topologyName;
     h3.textContent = "Topology Id: " + topologyId;
     const btn1 = clone.querySelector('[data-role="btn-1-main-topology"]');
     btn1.addEventListener('click', ()=> {
	 wasm.change_root_page(-1);
	 let apr = wasm.get_active_page_root();
	 navigate("/");
     });

     const parent = document.getElementById("workspace");
     parent.replaceChildren(clone);

 }

export function showTopology({id: pid}){
    let atom = readNode(pid);
    renderTopologyTemplate(atom);
}
