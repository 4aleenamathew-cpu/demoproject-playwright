import { expect, Locator, Page } from "@playwright/test";

export class Cart{
    page:Page
    cartlink:Locator
    addtocartbtn:Locator
    phonesection:Locator
    addTocartphonesectioncartlink:Locator
    cartpage:Locator
    placeorder:Locator
    monitorsection:Locator
    monitorproductlink:Locator
    item:Locator
    constructor(page:Page){
      this.page=page
      this.cartlink=page.getByRole("link",{name:'Samsung galaxy s7'})
      this.addtocartbtn=page.getByRole("link",{name:'Add to cart'})
      this.phonesection=page.getByRole("link",{name:'Phones'})
      this.monitorsection=page.getByRole("link",{name:'Monitors'})
      this.addTocartphonesectioncartlink=page.getByRole("link",{name:"Samsung galaxy s7"})
      this.item=page.locator(".card-title")
      
      this.monitorproductlink=page.getByRole("link",{name:"ASUS Full HD"})
      this.cartpage=page.getByRole("link",{name:"Cart", exact: true})
      this.placeorder=page.getByRole("button",{name:"Place Order"})
    }
    async addTocart(){
     await this.cartlink.click()
     await this.addtocartbtn.click()
      this.page.on('dialog',async dialog=>{
         //await this.page.waitForTimeout(3000)
         console.log(dialog.message)
         expect(dialog.message()).toBe('Product added.');
         await dialog.accept()

      })
      
    }
    async addTocartphonesection(){
      await this.phonesection.click()
      await expect(this.cartlink).toBeVisible()
      await this.cartlink.click()
      //await this.addTocartphonesectioncartlink.first().click()
     // this.page.waitForEvent('dialog')
     //await this.item.nth(0).click()
     await expect(this.addtocartbtn).toBeVisible()
    await this.addtocartbtn.click()
    
      this.page.on('dialog',async dialog=>{
         
         console.log(dialog.message())
         expect(dialog.message()).toBe('Product added.');
         await dialog.accept()

      })

      await this.cartpage.click()
      await expect(this.placeorder).toBeVisible()
      await this.placeorder.click()
      }
    async addTocartmonitorsection(){
      await this.monitorsection.click()
     await this.monitorproductlink.click()
     // this.page.waitForEvent('dialog')
     // await this.item.nth(9).click()
     await expect(this.addtocartbtn).toBeVisible()
    await this.addtocartbtn.click()
    
      this.page.on('dialog',async dialog=>{
         
         console.log(dialog.message())
         expect(dialog.message()).toBe('Product added.');
         await dialog.accept()

      })
      await this.cartpage.click()
      await expect(this.placeorder).toBeVisible()
      await this.placeorder.click()
      }  
}