import { Locator, Page } from '@playwright/test'
export class LoginPage {

readonly page :Page
readonly UserName:Locator;
readonly Password:Locator;
readonly Login:Locator;
readonly profileUserName:Locator
readonly errorMessage:Locator;

constructor (page:Page){
    this.page = page;
    this.UserName = page.locator('#userName');
    this.Password = page.locator('#password');
    this.Login = page.locator('#login');
    this.errorMessage = page.locator('#name')    
    this.profileUserName= page.locator('#userName-value')
}

async OpenLoginPage(){
   await this.page.goto('https://demoqa.com/login') ;

}
async login(UserName:string,Password:string){
    await this.UserName.fill(UserName);
    await this.Password.fill(Password); 
    await this.Login.click();
    

}

}