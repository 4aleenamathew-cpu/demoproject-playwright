import test from "@playwright/test";
import { POMmanager } from "../pagemodel/POMmanager";
const testdata=JSON.parse(JSON.stringify(require("../utils/orderdata.json")))


test("Signing into automation site",async({page})=>{
    
const pommanager1=new POMmanager(page)
const signupobject=pommanager1.getsignup()
await signupobject.gourl()
await signupobject.signupclose()
await signupobject.signupEnterdata(testdata.username+Date.now(),testdata.password)
})


test("login into  automation site using valid username and password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validLogin(testdata.validusername,testdata.validpassword)


})
test("login into  automation site using invalid username and valid password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.invalidUsernameLogin(testdata.invalidusername,testdata.validpassword)


})
test("login into  automation site using valid username and invalid password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validUsernameinvalidpasswordLogin(testdata.validusername,testdata.invalidpassword)


})
test("login into  automation site using invalid username and invalid password",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.invalidUsernameinvalidpasswordLogin(testdata.invalidusername,testdata.invalidpassword)


})
test("Add item to cart using valid creds and clik popup ok",async({page})=>{
const pommanager1=new POMmanager(page)
const loginobject=pommanager1.getlogin()
await loginobject.gourl1()
await loginobject.validLogin(testdata.validusername,testdata.validpassword)
const cartobject=pommanager1.getcart()
await cartobject.addTocart()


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

})

