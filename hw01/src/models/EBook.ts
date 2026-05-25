import { AbstractBook } from './AbstractBook';
import { Author } from './Author';

export class EBook extends AbstractBook {
  private _url: string;

  constructor(title: string, year: number, author: Author, url: string) {
    super(title, year, author);
    this._url = url;
    author.addBook(this);
  }

  public get url(): string {
    return this._url;
  }

  public getDescription(): string {
    return `E-book "${this.title}" by ${this.author.name} (${this.year}) - Available at: ${this._url}`;
  }
}
