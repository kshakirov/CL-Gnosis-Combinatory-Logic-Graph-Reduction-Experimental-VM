import {routesTable} from "./routes.js"

export function testMe(){
    console.log("hello from router")  ;
}

export function navigate(url){
    history.pushState(null, "", url);
    routeCurrentUrl();
    
}

export function routeCurrentUrl(){
    const currentRoute = location.href;
    console.log(`Now we are on ${currentRoute}`);
    for (let route of routesTable){
	console.log(route);
	let r = route.path.exec(currentRoute);
	if(r){
	    console.log(r.pathname.groups);
	    route.handler( r.pathname.groups);
	    break;
	}
    }
    
}
