import {login} from "./views/login.js";
import {register} from "./views/register.js";
import {home} from "./views/home.js";
import { loggedIn,loggedOut,isLoggedIn } from "./state/auth.js";

const routes={
    "/login":login,
    "/register":register,
    "/home": home
}

const protectedurl=['/home'];
const notroutes=["","/","/frontend/index.html"];
const entrypoint="/login";
const loggedpoint='/home';

let root=document.getElementById('root')
let basepath="/anime_spa"


export function changePage(){
    let currentpath=location.pathname.replace(basepath,"")

    
    //on startup
    if(notroutes.includes(currentpath))
    {
        if(isLoggedIn()){
            root.innerHTML=routes[loggedpoint]();
        }
        else{
            root.innerHTML=routes[entrypoint]();
        }
    }
    //on forward or backwards
    else if(routes[currentpath]!==undefined)
    {
        if(protectedurl.includes(currentpath)){
            if(isLoggedIn())
            {
                root.innerHTML=routes[currentpath]();
            }
            else
            {
                root.innerHTML=routes[entrypoint]();
            }
        }
        else{
            root.innerHTML=routes[currentpath]();
        }
    }
    //on bad url
    else
    {
        alert(currentpath+" !PAGE DOES NOT EXSIST");
        if(isLoggedIn())
        root.innerHTML=routes[loggedpoint]();
        else
        root.innerHTML=routes[entrypoint]();
        
    }



//     This function decides which page to display based on the current URL and whether the user is logged in.

// On application startup (empty or base URL), it redirects logged-in users to the home page and others to the login page.

// For valid routes:

// Protected routes are shown only if the user is logged in; otherwise the user is sent to the login page.

// Public routes are shown directly.

// For invalid URLs, an error is shown and the user is redirected to the home page if logged in, or to the login page if not.

// This function acts as the central router, ensuring correct navigation and access control.


}






