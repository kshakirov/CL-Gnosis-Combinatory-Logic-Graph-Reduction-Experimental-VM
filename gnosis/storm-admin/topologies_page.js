import { navigate, routeCurrentUrl } from "./router.js";
import { readNode,readString,wasm } from "./wasm_lib.js";

function createTopologiesList(start, end){
    let atoms = [];
    for (let i = start;i < end; i++){
	atoms.push(readNode(i));
    }
    return atoms;
}

 function renderTemplate(atoms){

     const tpl = document.getElementById("topologies-page");
     let clone = tpl.content.cloneNode(true);
     const ul = clone.querySelector('[data-role="ul-1"]');
     console.log(ul);
     for (let i = 0;i < 3; i++){
	 const content = readString(atoms[i].payload);
	 
	 const li = document.createElement('li');
	 const a = document.createElement('a');
	 a.setAttribute('href',"http://localhost:9090/");
	 a.setAttribute('data-topology-id',`${i}`);
	 a.textContent = content;
	 a.addEventListener('click', (e) =>{
	     e.preventDefault();
	     console.log("id is " + e.currentTarget.dataset.topologyId);
	     wasm.change_root_page(parseInt(e.currentTarget.dataset.topologyId));
	     let apr = wasm.get_active_page_root();
	     console.log(apr);
	     console.log(readNode(apr));
	     navigate("/topologies/" + apr);
	     routeCurrentUrl();
	     
	 })
	 li.append(a);
	 ul.append(li);
     }

     const parent = document.getElementById("workspace");
     parent.replaceChildren(clone);

 }



export function showTopologies(){
    const atoms = createTopologiesList(0,3);
    renderTemplate(atoms);
}
