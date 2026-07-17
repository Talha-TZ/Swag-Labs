import { Page, expect, Locator } from '@playwright/test';

export class HomePage {
    // Assign Variables
    readonly page : Page;
    readonly itemDescription : Locator;
    readonly Description : String[];
    readonly addToCartButton : Locator;
    readonly cartButton : Locator;
    readonly checkoutItemsList : Locator;
    readonly checkoutBtn : Locator;




    constructor(page: Page) {
        
        // Initialize locators
        this.page = page;
        this.itemDescription = page.locator('[data-test="inventory-item-description"]');
        this.Description = [];

        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.cartButton  = page.locator(".shopping_cart_link");

        this.checkoutItemsList  = page.locator('[data-test="inventory-item"]');
        this.checkoutBtn = page.getByRole('button', { name: /Checkout/i });


    }


    // Actions

    async isHomePageExists() {

        let title:string = await this.page.title();
        if(title=="Swag Labs")
        {
            console.log("Home page is displayed");
            return true;
        }
        return false;
    }

    async getItemDescription() {
        const count = await this.itemDescription.count();

        for (let i = 0; i < count; i++) {

        const d = await this.itemDescription.nth(i).textContent();

        this.Description.push(d?.trim() || '');

        console.log(this.Description);

        
    }
}



    async addItemToCartandprint(){

        let count = 3;
        for(let i = 0; i < count; i++){

            await this.addToCartButton.nth(i).click();
            await this.page.waitForTimeout(1000);
        }

        this.cartButton.click();

        for(let i = 0; i < count; i++){

            await this.checkoutItemsList.nth(i).allTextContents().then((textContents) => {
                console.log(`Item ${i + 1}: ${textContents.join(', ')}`);
            })
        }
        
    
}
        
    async pressCheckoutBtn(){
       await this.checkoutBtn.click();
    }


}