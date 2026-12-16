import{Page,Locator,expect} from '@playwright/test';
export class ProfilePage {
    readonly page:Page;
    readonly bookTable:Locator;
    
    readonly confirmDeleteOk : Locator;

    constructor(page:Page){
        this.page = page;
        this.bookTable = page.locator('#books-wrapper')
        this.confirmDeleteOk = page.locator('#closeSmallModal-ok')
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
     async deleteBook(title: string) {
    const bookRow = this.bookTable.getByRole('row').filter({ hasText: title });
    await this.page.locator('[title="Delete"]').first().click();
    
    //this.page.on('dialog', (dialog) => dialog.accept());
    await this.confirmDeleteOk.click();
  }

  async verifyBookNotAvailable(title: string) {
    await expect(this.bookLink(title)).toBeHidden();
  }
}


