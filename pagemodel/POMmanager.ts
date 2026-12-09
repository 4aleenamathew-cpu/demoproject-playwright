import { Page } from "@playwright/test";
import { Signup } from "./Signup";
import { Login } from "./Login";
import { Cart } from "./Cart";
import { Shipping } from "./Shipping.ts";
import { Logout } from "./Logout.ts";


export class POMmanager{
    page:Page
    signup:Signup
    login:Login
    cart:Cart
    shipping:Shipping
    logout:Logout
    

    constructor(page:Page){
        this.page=page
        this.signup=new Signup(page)
        this.login=new Login(page)
        this.cart=new Cart(page)
        this.shipping=new Shipping(page)
        this.logout=new Logout(page)
    }
    getsignup(){
        return this.signup
    }
    getlogin(){
        return this.login
    }
    getcart(){
        return this.cart
    }
    getShipping(){
        return this.shipping
    }
    getLogout(){
        return this.logout
    }
}