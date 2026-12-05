import { test, expect } from '../Fixtures/baseFixture';
import { LoginPage } from '../Pages/LoginPage';

test ('verify successful Login and open profile page ', async({loginPage,page})=>{
    await loginPage.login('jackseo1@gmail.com','Jack@123');

    await expect(page).toHaveURL(/profile/);
    await expect(loginPage.profileUserName).toHaveText('jackseo1@gmail.com')
    await page.screenshot({path : 'Screenshots/Login1.png'})

     })

    test('invalid login shows error message',async({loginPage,page})=>{
        await loginPage.login('wrong_user', 'Wrong@Pass1')
        await expect (loginPage.errorMessage).toHaveText('Invalid username or password!')
        await page.screenshot({path : 'Screenshots/Login1.png'})
   

})