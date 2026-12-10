import test from "@playwright/test";
import { POMmanager } from "../pagemodel/POMmanager";
const testdata=JSON.parse(JSON.stringify(require("../utils/orderdata.json")))
test("Sign up close",async({page})=>{
    
const pommanager1=new POMmanager(page)
const signupobject=pommanager1.getsignup()
await signupobject.gourl()
await signupobject.signupclose()
})

test("Signing into automation site",async({page})=>{
    
const pommanager1=new POMmanager(page)
const signupobject=pommanager1.getsignup()
await signupobject.gourl()
await signupobject.signupEnterdata(testdata.username+Date.now(),testdata.password)
//await page.pause()
})


test("login into  automation site using valid username and password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validLogin(testdata.validusername,testdata.validpassword)

//await page.pause()
})
test("login into  automation site using invalid username and valid password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.invalidUsernameLogin(testdata.invalidusername,testdata.validpassword)
//await page.pause()

})
test("login into  automation site using valid username and invalid password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validUsernameinvalidpasswordLogin(testdata.validusername,testdata.invalidpassword)

//await page.pause()
})
test("login into  automation site using invalid username and invalid password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.invalidUsernameinvalidpasswordLogin(testdata.invalidusername,testdata.invalidpassword)

//await page.pause()
})
test("Add item to cart using valid creds and clik popup ok",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validLogin(testdata.validusername,testdata.validpassword)
const cartobject=pommanager1.getcart()
await cartobject.addTocart()
//await page.pause()

})
test("Add item from phone section to cart using valid creds and purchase",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validLogin(testdata.validusername,testdata.validpassword)
const cartobject=pommanager1.getcart()
await cartobject.addTocartphonesection()
const shippingobject=pommanager1.getShipping()
await shippingobject.addDetails()
await shippingobject.purchase()
const logoutobject=pommanager1.getLogout()
await logoutobject.logoutfn()
//await page.pause()
})
test("Add item from moitor section to cart using valid creds and purchase",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validLogin(testdata.validusername,testdata.validpassword)
const cartobject=pommanager1.getcart()
await cartobject.addTocartmonitorsection()
const shippingobject=pommanager1.getShipping()
await shippingobject.addDetails()
await shippingobject.purchase()
const logoutobject=pommanager1.getLogout()
await logoutobject.logoutfn()
//await page.pause()
})
test("loginlogout",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validLogin(testdata.validusername,testdata.validpassword)
const logoutobject=pommanager1.getLogout()
await logoutobject.logoutfn()
//await page.pause()
})

