import { test } from '../Fixtures/baseFixture';
import bookData from '../test-data/files/bookData.json'

test('deleted book disappears from profile', async ({ addToCartPage, profilePage }) => {
  // Arrange: put the book in the profile
  await addToCartPage.addBook(bookData.bookTitle);
  await profilePage.open();
  await profilePage.verifyBookAvailable(bookData.bookTitle);   // it is there

  // Act: delete it
  await profilePage.deleteBook(bookData.bookTitle);

  // Assert: it is gone
 await profilePage.verifyBookNotAvailable(bookData.bookTitle);
 await profilePage.page.screenshot({path : 'Screenshots/DeleteBook.png'})
});