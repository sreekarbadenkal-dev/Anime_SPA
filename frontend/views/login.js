import { authNav } from "./authNav.js"

export function login() {
    return  /*html*/`
    <div class="login_container">
        <form action="">
            <div class="title_container">
                <h1>LOGIN</h1>
            </div>
            <div class="input_container">
                <label>E-mail</label>
                <i class="fa-solid fa-envelope"></i>
                <input type="email" name="email" > 
            </div>
            <div class="input_container">
                <label>Password</label>
                <i class="fa-solid fa-lock"></i>
                <input type="password" name="password">
            </div>
            <div class="submit">
                <button>Submit</button>
            </div>
            ${authNav()}
        </form>
    </div>
    `
}