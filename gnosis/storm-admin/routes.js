import {showTopology} from "./topology_page.js"
import {showTopologies} from "./topologies_page.js"


export const routesTable = [
  { path: "/",     handler: showTopologies },
  { path: "/topologies/:id", handler: showTopology },
];
