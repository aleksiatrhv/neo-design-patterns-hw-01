import { Author } from './models/Author';
import { Book } from './models/Book';
import { EBook } from './models/EBook';
import { Copy } from './models/Copy';
import { Reader } from './models/Reader';
import { Library } from './models/Library';
import { BorrowService } from './services/BorrowService';

const author = new Author('John Doe');
const book = new Book('The Great Book', 2020, author);
const ebook = new EBook('Digital Book', 2021, author, 'https://example.com/ebook');

const copy1 = new Copy(book);
const copy2 = new Copy(book);

const reader = new Reader('1', 'Alice');

const library = new Library();
library.addAuthor(author);
library.addBook(book);
library.addBook(ebook);
library.addCopy(copy1);
library.addCopy(copy2);
library.addReader(reader);

const borrowService = new BorrowService();

console.log('Attempting to borrow copy1...');
const borrowResult1 = borrowService.borrow(reader, copy1);
console.log(`Borrow result: ${borrowResult1}`);

console.log('Attempting to borrow copy1 again...');
const borrowResult2 = borrowService.borrow(reader, copy1);
console.log(`Borrow result: ${borrowResult2}`);

console.log('Attempting to return copy1...');
borrowService.returnBook(reader, copy1);
console.log(`Copy1 is available: ${copy1.isCopyAvailable()}`);

console.log('\nBook descriptions:');
console.log(book.getDescription());
console.log(ebook.getDescription());
