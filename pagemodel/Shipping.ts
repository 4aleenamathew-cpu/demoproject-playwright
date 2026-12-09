import { expect, Locator, Page } from "@playwright/test";

export class Shipping{
    page:Page
    name:Locator
    country:Locator
    city:Locator
    card:Locator
    purchasebtn:Locator
    ok:Locator
    constructor(page:Page){
    this.page=page
    this.name=page.locator("#name")
    this.country=page.getByLabel("country")
    this.city=page.getByLabel("city")
    this.card=page.getByLabel("card")
    this.purchasebtn=page.getByRole("button",{name:"Purchase"})
    this.ok=page.getByRole("button",{name:"OK"})
    }
    async addDetails(){
        await this.name.fill("Aleena")
        await this.country.fill("india")
        await this.city.fill("kannur")
        await this.card.fill("0077765")
        await this.purchasebtn.click()
 
    }
    async purchase(){
    await this.purchasebtn.click()
    await this.page.waitForTimeout(1000)
    await expect(this.page.getByRole('heading', {name: 'Thank you for your purchase!'})).toBeVisible();
    await this.ok.click()
    await this.page.waitForTimeout(1000)
    }
}