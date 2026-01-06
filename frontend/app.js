import { changePage } from "./router.js";
//on refresh
changePage();

//on back or forward
window.addEventListener('popstate',_=>changePage());

//change view on login  or register etc
let anchs=document.querySelectorAll('a');
anchs.forEach(a=>a.addEventListener('click',e=>
    {
        e.preventDefault()
        history.pushState({}, "", a.href);
        changePage()
    }
    ))
 