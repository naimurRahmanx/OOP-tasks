class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  display() {
    console.log(`"${this.title}" by ${this.author} (${this.year})`);
  }
}


const b1 = new Book("Clean Code", "Robert C. Martin", 2008);
const b2 = new Book("Effective JavaScript", "David Herman", 2012);

b1.display();
b2.display();
