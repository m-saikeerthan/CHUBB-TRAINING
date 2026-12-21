import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LibManage {

    books= 50

    getAvailableBooks(): number {
        return this.books;
    }

    addBooks(count: number): number {
        if (count < 0) {
            return this.getAvailableBooks();
        }
        this.books += count;
        return this.getAvailableBooks();
    }

    borrowBooks(count: number): number {
        if (count > this.getAvailableBooks()) {
            return -1;
        }
        this.books -= count;
        return this.getAvailableBooks();
    }

    returnBooks(count: number): number {
        this.books += count;
        return this.getAvailableBooks();
    }

    isAvailable(count: number): boolean {
        return this.getAvailableBooks() >= count;
    }

}
