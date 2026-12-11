import{Page,Locator} from '@playwright/test';

export class AddToCartPage {
    readonly page:Page;
    readonly book:Locator;
    readonly addToCart:Locator;

    constructor(page:Page){
        this.page = page ;
        this.book = page.getByText('Git Pocket Guide');
        this.addToCart = page.getByRole('button',{name:'Add to your collection'});
    }
    async openbookstore(){
        await this.page.goto('https://demoqa.com/books')
    }
    async addBook(bookTitle : string) {
    await this.openbookstore();
    await this.book.click();
    await this.addToCart.click();
    this.page.on('dialog',(dialog) => dialog.accept());


    }
}