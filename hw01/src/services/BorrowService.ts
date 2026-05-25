import { Reader } from '../models/Reader';
import { Copy } from '../models/Copy';

export class BorrowService {
  public borrow(reader: Reader, copy: Copy): boolean {
    if (!copy.isAvailable) {
      return false;
    }

    copy.isAvailable = false;
    reader.borrowCopy(copy);
    return true;
  }

  public returnBook(reader: Reader, copy: Copy): void {
    if (reader.borrowedCopies.includes(copy)) {
      copy.isAvailable = true;
      reader.returnCopy(copy);
    }
  }
}
