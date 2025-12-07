class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    if (book instanceof Book) {
      this.books.push(book);
    }
  }

  removeBook(title) {
    const index = this.books.findIndex(
      b => b.title.toLowerCase() === title.toLowerCase()
    );
    if (index === -1) {
      return false;
    }
    this.books.splice(index, 1);
    return true;
  }

  listAllBooks() {
    if (this.books.length === 0) {
      console.log("No books in library.");
      return;
    }
    console.log("All books in library:");
    for (const b of this.books) {
      b.display();
    }
  }

  searchByAuthor(author) {
    const matches = this.books.filter(
      b => b.author.toLowerCase() === author.toLowerCase()
    );

    console.log(`Books by ${author}:`);
    if (matches.length === 0) {
      console.log("No books found by this author.");
      return;
    }
    for (const b of matches) {
      b.display();
    }
  }
}


const lib = new Library();
lib.addBook(new Book("Clean Code", "Robert C. Martin", 2008));
lib.addBook(new Book("Clean Architecture", "Robert C. Martin", 2017));
lib.addBook(new Book("Effective JavaScript", "David Herman", 2012));

lib.listAllBooks();
lib.searchByAuthor("Robert C. Martin");
lib.removeBook("Clean Code");
lib.listAllBooks();
