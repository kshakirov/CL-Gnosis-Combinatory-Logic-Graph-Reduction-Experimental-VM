import {showTopology} from "./topology_page.js"
import {showTopologies} from "./topologies_page.js"


export const routesTable = [
    { path: new URLPattern({pathname: "/"}),     handler: showTopologies },
    // { path: "/topologies/10", handler: showTopology, params: 10 },
    // { path: "/topologies/11", handler: showTopology, params: 11 },
    // { path: "/topologies/12", handler: showTopology,params: 12 },
    { path:  new URLPattern({pathname: "/topologies/:id"}), handler: showTopology}
];
