import { Page, expect, Locator } from '@playwright/test';

export class LoginPage {
    // Assign Variables
    readonly page : Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;




    constructor(page: Page) {
        
        // Initialize locators
        this.page = page;
        this.usernameInput =page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button');


    }


    // Actions
    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }



}