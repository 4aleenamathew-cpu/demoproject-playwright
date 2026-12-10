import { expect, Locator, Page } from "@playwright/test";


export class Logout{
    page:Page
    logout1:Locator
    constructor(page:Page){
        this.page=page
        this.logout1=page.locator("#logout2")
    }
    async logoutfn(){
        await expect(this.logout1).toBeVisible()
        await this.logout1.click()
    }
}