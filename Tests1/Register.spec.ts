import{test, expect} from '@playwright/test';
import { RegisterPage } from '../Pages/RegisterPage';
import * as registerData from '../test-data/files/registerData.json'

test ('verify successful Registration',async({page}) => {

    const registerPage = new RegisterPage(page);
    const user = registerData.user
    await registerPage.openWebsite()


    await registerPage.register(
        user.firstName,
        user.lastName,
        user.email,
        user.gender,
        user.mobile,
        user.DOB,
        user.Subjects,
        user.Hobbies,
        user.Pictures,
        user.Current_Address,
        user.State,
        user.City
     );

  await expect(registerPage.successTitle).toHaveText(registerData.expectedMessage);

    await page.screenshot({ path: 'Screenshots/Registration1.png' });
})