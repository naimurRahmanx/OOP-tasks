const fs = require("fs");

function saveBooksToFile(books, filename) {
  let data = "";

  for (const b of books) {
    data += `Title=${b.title}\n`;
    data += `Author=${b.author}\n`;
    data += `Year=${b.year}\n`;
    data += `---\n`; // separator between books
  }

  fs.writeFileSync(filename, data, "utf8");
}

function readBooksFromFile(filename) {
  const content = fs.readFileSync(filename, "utf8");
  const lines = content.split(/\r?\n/);

  const books = [];
  let title = null;
  let author = null;
  let year = null;

  for (const line of lines) {
    if (line.startsWith("Title=")) {
      title = line.substring("Title=".length);
    } else if (line.startsWith("Author=")) {
      author = line.substring("Author=".length);
    } else if (line.startsWith("Year=")) {
      year = parseInt(line.substring("Year=".length), 10);
    } else if (line === "---") {
      if (title && author && Number.isInteger(year)) {
        books.push(new Book(title, author, year));
      }
      // reset for next book
      title = null;
      author = null;
      year = null;
    }
  }

  // handle file that doesn't end with '---'
  if (title && author && Number.isInteger(year)) {
    books.push(new Book(title, author, year));
  }

  return books;
}


const originalBooks = [
  new Book("Clean Code", "Robert C. Martin", 2008),
  new Book("Effective JavaScript", "David Herman", 2012)
];

const filename = "books.txt";
saveBooksToFile(originalBooks, filename);

const loadedBooks = readBooksFromFile(filename);
console.log("Books loaded from file:");
for (const b of loadedBooks) {
  b.display();
}
