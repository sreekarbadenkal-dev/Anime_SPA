import { authNav } from "./authNav.js"

export function register() {
     return  /*html*/`
    <div class="register_container">
        <form action="">
            <div class="title_container">
                <h1>REGISTER</h1>
            </div>
            <div class="input_container">
                <label>User Name</label>
                <i class="fa-solid fa-user"></i>
                <input type="text" name="username" >
            </div>
            <div class="input_container">
                <label>E-mail</label>
                <i class="fa-solid fa-envelope"></i>
                <input type="email" name="email" > 
            </div>
            <div class="input_container">
                <label>Password</label>
                <i class="fa-solid fa-lock"></i>
                <input type="password" name="password" >
            </div>
                <div class="input_container">
                <label>Confirm Password</label>
                <i class="fa-solid fa-lock"></i>
                <input type="password" name="confirm_password">
            </div>
            <div class="submit">
                <button>Submit</button>
            </div>
            ${authNav()}
        </form>
       
    </div>
    `
}