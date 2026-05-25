import { AbstractBook } from './AbstractBook';

export class Copy {
  private _book: AbstractBook;
  private _isAvailable: boolean;

  constructor(book: AbstractBook) {
    this._book = book;
    this._isAvailable = true;
  }

  public get book(): AbstractBook {
    return this._book;
  }

  public get isAvailable(): boolean {
    return this._isAvailable;
  }

  public set isAvailable(value: boolean) {
    this._isAvailable = value;
  }

  public isCopyAvailable(): boolean {
    return this._isAvailable;
  }
}
