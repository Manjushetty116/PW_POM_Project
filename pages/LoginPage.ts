import { Locator, Page } from "@playwright/test"

export class LoginPage{

    readonly page : Page;
    readonly username_textbox: Locator;
    readonly password_textbox : Locator;
    readonly Login_button  : Locator;

    constructor(page : Page){

    this.page = page;
    this.username_textbox =  page.getByRole('textbox', { name: 'Username' });
    this.password_textbox = page.getByRole('textbox', { name: 'Password' });
    this.Login_button = page.getByRole('button', { name: ' Login' });

    }

    async gotoLoginPage(){
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }

    async login(user: string, password: string){
        await this.username_textbox.fill(user);
        await this.password_textbox.fill(password);
        await this.Login_button.click();
    }

    // username_textbox =  page.getByRole('textbox', { name: 'Username' });
    // password_textbox = page.getByRole('textbox', { name: 'Password' });
    // Login_button = page.getByRole('button', { name: ' Login' });     
}