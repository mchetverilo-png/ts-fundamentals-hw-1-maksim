import { Book } from "./book.js";
import { Library } from "./library.js";

const library = new Library();

// Створюємо кілька книжок різних жанрів
const book1 = new Book("1", "1984", "George Orwell", 1949, "dystopian");
const book2 = new Book("2", "The Hobbit", "J.R.R. Tolkien", 1937, "fantasy");
const book3 = new Book("3", "A Brief History of Time", "Stephen Hawking", 1988, "science");

// Додаємо до бібліотеки
library.add(book1);
library.add(book2);
library.add(book3);

console.log("=== Всі книги в бібліотеці ===");
library.listAll().forEach((book) => console.log(book.getInfo()));

// Одна книга позичається
console.log("\n=== Позичаємо книгу «1984» для Alice ===");
library.borrow("1", "Alice");

console.log("=== Список після позики ===");
library.listAll().forEach((book) => console.log(book.getInfo()));

// Книга повертається
console.log("\n=== Повертаємо книгу ===");
library.return("1");

console.log("=== Список після повернення ===");
library.listAll().forEach((book) => console.log(book.getInfo()));

// Видаляємо одну книгу
console.log("\n=== Видаляємо книгу «The Hobbit» ===");
library.remove("2");

console.log("=== Фінальний список книг ===");
library.listAll().forEach((book) => console.log(book.getInfo()));
