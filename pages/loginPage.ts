
import { Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
 private username='#user-name';
    private password='#password';
    private login_but='#login-button';
  constructor(page: Page) {
    this.page = page;
  }

 /*  private usernameInput = () => this.page.locator('#user-name');
  private passwordInput = () => this.page.locator('#password');
  private loginButton = () => this.page.locator('#login-button'); */

  async navigating_to_loginpage() {
    await this.page.goto(process.env.BASE_URL ?? '',{waitUntil:'domcontentloaded'});
  }

  async login(username: string, password: string) {
     await this.page.locator(this.username).fill(username);
        await this.page.locator(this.password).fill(password);
        await this.page.locator(this.login_but).click();
  }
}