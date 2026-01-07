import { changePage } from "./router.js";
//on refresh
changePage();

//on back or forward
window.addEventListener('popstate',_=>changePage());

//change view on login  or register etc
// let anchs=document.querySelectorAll('a');
document.addEventListener('click',e=>
    {
        // console.log(e.target);
        if(!e.target.closest('a'))
            return;

        let anchs=e.target.closest('a')
        if(!anchs.classList.contains('anchs'))
            return;

        e.preventDefault()
        history.pushState({}, "", anchs.href);
        changePage()
    }
)
 