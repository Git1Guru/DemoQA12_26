import { test,expect } from '../Fixtures/baseFixture';
import bookData from '../test-data/files/bookData.json'

test('added book is available in profile', async ({ addToCartPage, profilePage }) => {
  await addToCartPage.addBook(bookData.bookTitle);              

  await profilePage.open();                                     
  await profilePage.verifyBookAvailable(bookData.bookTitle);    
   
});