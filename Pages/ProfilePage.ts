import{Page,Locator,expect} from '@playwright/test';
export class ProfilePage {
    readonly page:Page;
    readonly bookTable:Locator;

    constructor(page:Page){
        this.page = page;
        this.bookTable = page .locator('.books-wrapper')
}

    async open(){
        await this.page.goto('https://demoqa.com/profile');
    }
bookLink(title:string):Locator{
    return this.page.getByRole('link',{name:title});
}
     async verifyBookAvailable(title: string) {
    await expect(this.bookLink(title)).toBeVisible();
    
}
}
