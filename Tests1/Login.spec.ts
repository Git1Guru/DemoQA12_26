import { test, expect } from '../Fixtures/baseFixture';
import { LoginPage } from '../Pages/LoginPage';
import * as loginData from '../test-data/files/loginData.json'

test ('verify successful Login and open profile page ', async({loginPage,page})=>{
    await loginPage.login(loginData.validUser.username ,loginData.validUser.password);

    await expect(page).toHaveURL(/profile/);
    await expect(loginPage.profileUserName).toHaveText(loginData.validUser.username)
    await page.screenshot({path : 'Screenshots/Login.png'})

     })

   for (const data of loginData.invalidUsers) {
  test(`invalid login: ${data.testName}`, async ({ loginPage, page }) => {
    await loginPage.login(data.username, data.password);

    await expect(loginPage.errorMessage).toHaveText(data.expectedError);

        await page.screenshot({path : 'Screenshots/Login1.png'})
   

   })
   }