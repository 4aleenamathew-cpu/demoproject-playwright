import { expect, Locator, Page } from "@playwright/test";

export class Login{
    page:Page
    loginbtn:Locator
    loginlink:Locator
    username1:Locator
    password1:Locator
    constructor(page:Page){
    this.page=page
    this.loginlink=page.getByRole('link', { name: 'Log in' });
     this.loginbtn=page.getByRole('button', { name: 'Log in' });
    this.username1=page.locator("#loginusername")
     this.password1=page.locator("#loginpassword")
    }
    async gourl1(){
        await this.page.goto("https://demoblaze.com")
    }
    async validLogin(validusername:string,validpassword:string){
    await this.loginlink.click()
    await this.username1.fill(validusername)
    await this.password1.fill(validpassword)
    await this.loginbtn.click()
    //await this.page.waitForLoadState('networkidle')
   /* this.page.on('dialog',async dialog=>{
    //await this.page.waitForTimeout(3000)
    console.log(dialog.message)
    //expect(dialog.message()).toBe('User does not exist.');
    await dialog.accept()//dimss() can used to cancel
})*/
 await expect(this.page.getByText('Welcome '+validusername)).toBeVisible()
    console.log("Login is successfull with valid login credentials")
    
    }
    async invalidUsernameLogin(invalidusername:string,validpassword:string){
    
        await this.loginlink.click()
        await this.username1.fill(invalidusername)
        await this.password1.fill(validpassword)

        await this.loginbtn.click()
        this.page.on('dialog',async dialog=>{
    //await this.page.waitForTimeout(3000)
    console.log(dialog.message())
    expect(dialog.message()).toBe('User does not exist.');
    await dialog.accept()//dimss() can used to cancel
})

    console.log("Login is unsuccessfull with invaliduserrname credentials")
    }
    async validUsernameinvalidpasswordLogin(validusername:string,invalidpassword:string){
    
        await this.loginlink.click()
        await this.username1.fill(validusername)
        await this.password1.fill(invalidpassword)

        await this.loginbtn.click()
        this.page.on('dialog',async dialog=>{
    //await this.page.waitForTimeout(3000)
    console.log(dialog.message())
    expect(dialog.message()).toBe('Wrong password.');
    await dialog.accept()//dimss() can used to cancel
})

    console.log("Login is unsuccessfull with invalidpassword")
    }
    async invalidUsernameinvalidpasswordLogin(invalidusername:string,invalidpassword:string){
    
        await this.loginlink.click()
        await this.username1.fill(invalidusername)
        await this.password1.fill(invalidpassword)

        await this.loginbtn.click()
        this.page.on('dialog',async dialog=>{
    //await this.page.waitForTimeout(3000)
    console.log(dialog.message)
    expect(dialog.message()).toBe('User does not exist.');
    await dialog.accept()//dimss() can used to cancel
})

    console.log("Login is unsuccessfull with invalidusername invalidpassword")
    }
}