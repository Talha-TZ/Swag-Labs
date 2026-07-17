
import { test, expect } from '@playwright/test';
import { APP_URL } from '../utils/env';
import { VALID_USERNAME} from '../utils/env';
import { VALID_PASSWORD } from '../utils/env';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { env } from 'node:process';
import { CheckoutPage } from '../pages/CheckoutPage';
import { RandomDataUtil } from '../utils/randomDataGenerator';

let homePage: HomePage;
let loginPage: LoginPage;
let checkoutPage: CheckoutPage;

test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page); 
    checkoutPage = new CheckoutPage(page);  
     await page.goto(APP_URL);
    
});


test('EndtoEnd',async({page})=>{

    expect(await homePage.isHomePageExists()).toBe(true);

    await loginPage.login(VALID_USERNAME,VALID_PASSWORD);

    await page.waitForTimeout(2000);

    await homePage.getItemDescription();
    
    await homePage.addItemToCartandprint();
    await page.waitForTimeout(2000);

    await homePage.pressCheckoutBtn();

    //let firstname = RandomDataUtil.getFirstName();

    await checkoutPage.checkoutDataFill(RandomDataUtil.getFirstName(), RandomDataUtil.getMiddleName(), RandomDataUtil.getZipCode());
    await page.waitForTimeout(2000);

    await checkoutPage.checkoutDataContainerData();
    await page.waitForTimeout(2000);

    await checkoutPage.clickFinishBtn();

    expect(await page.locator('h2').textContent()).toBe("Thank you for your order!");

    await checkoutPage.downloadFile();

    

});