import { expect, Locator, Page } from "@playwright/test"
export class Signup{
    page:Page
    signupbtn:Locator
    username:Locator
    password:Locator
    closebtn:Locator
    signupbtn1:Locator
    constructor(page:Page){
     this.page=page
     this.signupbtn=page.locator("#signin2")
     this.closebtn=page.locator('#signInModal .btn.btn-secondary');
     this.signupbtn1=page.getByRole("button",{name:'Sign up'})
     this.username=page.locator("#sign-username")
     this.password=page.locator("#sign-password")

    }
    async gourl(){
        await this.page.goto("https://demoblaze.com")

    }
    async signupEnterdata(suname:string,spass:string){
        await this.signupbtn.click()
        await this.username.fill(suname)
        await this.password.fill(spass)
       /*  await this.page.on("dialog",async dialog=>{
        await this.page.waitForTimeout(3000)
        console.log(dialog.message())
        expect(dialog.message()).toBe("Sign up successful.")
        dialog.accept()
        })
        await this.signupbtn1.click()*/
        const dialogPromise = this.page.waitForEvent('dialog');

await this.signupbtn.click();

const dialog = await dialogPromise;

console.log(dialog.message());

expect(dialog.message()).toBe('Sign up successful.');

await dialog.accept();
     

        
    }
    async signupclose(){
        await this.signupbtn.click()
        await this.closebtn.click()
    }
}