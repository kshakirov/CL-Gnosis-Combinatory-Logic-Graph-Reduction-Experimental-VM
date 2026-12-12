import {routesTable} from "./routes.js"

export function testMe(){
    console.log("hello from router")  ;
}

export function navigate(url){
    history.pushState(null, "", url);
    routeCurrentUrl();
    
}

export function routeCurrentUrl(){
    const currentRoute = location.pathname;
    console.log(`Now we are on ${currentRoute}`);
    for (let route of routesTable){
	console.log(route);
	if(route.path === currentRoute){
	    console.log("Found Route param is " + route.params);
	    route.handler(route.params);
	    break;
	}
    }
    
}
