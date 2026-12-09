import {Page,Locator} from '@playwright/test'
export class RegisterPage{

    readonly page:Page;
    readonly firstName:Locator;
    readonly LastName:Locator;
    readonly Email:Locator;
    readonly Gender:Locator;
    readonly Mobile:Locator;
    readonly DOB:Locator;
    readonly Subjects: Locator;
    readonly subjectOptions: Locator;
   readonly Hobbies:Locator;
    readonly Picture:Locator;
     readonly Current_Address:Locator;
     readonly State:Locator;
     readonly City :Locator;
     readonly Submit:Locator;
      readonly successTitle: Locator;
      
     
     
     constructor(page:Page){
        this.page = page
        this.firstName = page.locator('#firstName');
        this.LastName = page.locator('#lastName');
        this.Email = page.locator('#userEmail');
        this.Gender = page.locator('#gender-radio-1');
        this.Mobile = page.locator('#userNumber');
        this.DOB = page.locator('input#dateOfBirthInput');
        this.Subjects = page.locator('#subjectsInput');                         // the input box (you type here)
        this.subjectOptions = page.locator('.subjects-auto-complete__option');  // the dropdown items (you click here)
        this.Hobbies = page.locator('#hobbiesWrapper label.form-check-label');
         this.Picture = page.locator('input#uploadPicture');
         this.Current_Address = page.locator('#currentAddress');
         //this.State = page.locator('input#react-select-3-input')
         //this.City = page.locator('span#react-select-4-live-region')

         this.State = page.locator('#state');
        this.City  = page.locator('#city');
         this.Submit = page.locator('#submit')
         this.successTitle = page.locator('#example-modal-sizes-title-lg');
           
     }
     async openWebsite(){
        await this.page.goto("https://demoqa.com/automation-practice-form");
     }
      async register(FirstName:string,LastName:string, Email:string, Gender:string,Mobile:string,DOB:string,
        Subjects:string,Hobbies:string,Picture:string,Current_Address:string,State:string,City:string){
            await this.firstName.fill(FirstName);
            await this.LastName.fill(LastName);
            await this.Email.fill(Email);
            await this.Gender.click();
            await this.Mobile.fill(Mobile);
            await this.DOB.fill(DOB);
            for(const subject of Subjects.split(','))  {
                await this.Subjects.fill(subject.trim());
                await this.subjectOptions.filter({hasText:subject.trim()}).click();

            }                                    
            
           for (const hobby of Hobbies.split(',')) {
            await this.Hobbies.filter ({hasText:hobby.trim()}).click();
           }
           await this.Picture.setInputFiles('test-data/files/Test cam-POCAM.pdf');
            await this.Current_Address.fill(Current_Address);
            await this.State.click();                                   // open State dropdown
             await this.State.getByText(State, { exact: true }).click(); // pick NCR

        await this.City.click();                                    // open City (enabled now)
        await this.City.getByText(City, { exact: true }).click();   // pick Delhi
            
            await this.Submit.click();
      }
    
}


