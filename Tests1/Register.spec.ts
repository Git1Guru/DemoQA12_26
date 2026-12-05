import{test, expect} from '@playwright/test';
import { RegisterPage } from '../Pages/RegisterPage';

test ('verify successful Registration',async({page}) => {

    const registerPage = new RegisterPage(page);
    await registerPage.openWebsite()

    await registerPage.register('jack','seo1', 'jackseo1@gmail.com','Male','9876543210','28 November 2026','Maths,English','Sports,Music',
        'Test', 'NCR','Delhi');

    await expect(registerPage.successTitle).toHaveText('Thanks for submitting the form');
    await page.screenshot({ path: 'screenshots/Registration1.png' });
  
 
  

    

})