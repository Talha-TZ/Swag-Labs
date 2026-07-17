import { Page, expect, Locator } from '@playwright/test';

export class CheckoutPage {
    // Assign Variables
    readonly page : Page;
    readonly firstNameInput : Locator;
    readonly lastNameInput : Locator;
    readonly zipcodeInput : Locator;
    readonly continueBtn : Locator;

    readonly checkoutDataContainer : Locator;
    readonly finishBtn : Locator;

    readonly downloadBtn : Locator;





    constructor(page: Page) {
        
        // Initialize locators
        this.page = page;
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' }) ;
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.zipcodeInput = page.getByRole('textbox', { name: 'Zip/Postal Code' });
        this.continueBtn = page.locator('[data-test="continue"]') ;
        this.checkoutDataContainer = page.locator('[data-test="checkout-summary-container"]');
        this.finishBtn = page.getByRole('button', { name: 'Finish' });
        this.downloadBtn = page.getByRole('button', { name: 'Generate PDF order' });

    }


    // Actions

    async checkoutDataFill(firstname: string, lastname: string, zipcode: string){
        await this.firstNameInput.fill(firstname);
        await this.lastNameInput.fill(lastname);
        await this.zipcodeInput.fill(zipcode);
        await this.page.waitForTimeout(3000);
        await this.continueBtn.click();
    }

    async checkoutDataContainerData(){
        let a = await this.checkoutDataContainer.allTextContents();

        console.log(a);
    }

    async clickFinishBtn(){
        await this.finishBtn.click();
    }


    async downloadFile(){
    // Start waiting for the download before clicking the download link
    const [download]  = await Promise.all([
    this.page.waitForEvent('download'), // 1. Wait for download to begin
    this.downloadBtn.click() // 2. Click to trigger download
    ]);
    // Optional: Save the file to a specific path
    await download.saveAs('Downloads/Reciept.pdf');

    }


}