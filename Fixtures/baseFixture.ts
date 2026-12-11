import{test as base, expect, Page} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage';
import{ AddToCartPage } from '../Pages/AddToCartPage';
import {ProfilePage} from '../Pages/ProfilePage';
import * as loginData from '../test-data/files/loginData.json'

type MyFixtures = {
    loginPage : LoginPage
    loggedInPage:Page;
    addToCartPage: AddToCartPage;
    profilePage: ProfilePage;
}

export const test = base.extend<MyFixtures>({
    loginPage:async({page}, use) => {
        const loginPage = new LoginPage(page)
        await loginPage.OpenLoginPage()
        await use(loginPage);
    },

    loggedInPage: async({page,loginPage},use) =>{
        await loginPage.login(loginData.validUser.username,loginData.validUser.password)
        await expect(page).toHaveURL(/profile/);
        await use(page);
    },

    addToCartPage:async({loggedInPage}, use) => {
        await use(new AddToCartPage(loggedInPage));
    },
    
    profilePage:async ({loggedInPage}, use)=>{
        await use(new ProfilePage(loggedInPage));
    },
});
export{ expect } from '@playwright/test'