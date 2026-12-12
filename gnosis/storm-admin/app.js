import {initWasm,wasm, objectPoolBase} from "./wasm_lib.js"

const nodeToDomMap = new Map();
let root;
let page_root;
import {navigate, routeCurrentUrl} from "./router.js"
async function run() {
    await initWasm();
    root = document.getElementById('app');
    page_root = wasm.get_active_page_root();
    //console.log(page_root);
    routeCurrentUrl();
//    routeToPage(page_root);
}

//simplified
function routeToPage(root){
    let r_node= readNode(root);
    let template_atom = readNode(r_node.left);
    navigate("/");
    switch(template_atom.payload){
    case 100:{
	console.log("main page")
	
	break;
    }
    case 111:{
	console.log("topology page");
	let topology_tmpl_combination = r_node;
	navigate("topologies/" + root);
	renderTopologyTemplate(topology_tmpl_combination);
	break
    }
    default: {
	console.log("main page no root id");
	const atoms = createTopologiesList(0,3);
	renderTemplate(atoms);
    }
    }
    
    
}





run().catch(console.error);
