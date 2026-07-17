
import { test, expect } from '@playwright/test';
import { APP_URL } from '../utils/env';
import { VALID_USERNAME} from '../utils/env';
import { VALID_PASSWORD } from '../utils/env';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { env } from 'node:process';

let homePage: HomePage;
let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page); 
    loginPage = new LoginPage(page);  
     await page.goto(APP_URL);
    
});


test('Inventory',async({page})=>{

        expect(await homePage.isHomePageExists()).toBe(true);
        await loginPage.login(VALID_USERNAME,VALID_PASSWORD);

        await page.waitForTimeout(2000);
        expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
        await homePage.getItemDescription();

        await homePage.addItemToCartandprint();



});
