import { describe, it, expect } from "vitest";
import { Book } from "./book.js";

describe("Book", () => {
  it("має публічні поля id, title, author, year, genre", () => {
    const book = new Book("id-1", "Title", "Author", 2000, "fiction");
    expect(book.id).toBe("id-1");
    expect(book.title).toBe("Title");
    expect(book.author).toBe("Author");
    expect(book.year).toBe(2000);
    expect(book.genre).toBe("fiction");
  });

  it("getStatus() повертає available за замовчуванням", () => {
    const book = new Book("1", "T", "A", 2000, "science");
    expect(book.getStatus()).toBe("available");
  });

  it("markBorrowed встановлює borrowed та borrowedBy", () => {
    const book = new Book("1", "T", "A", 2000, "history");
    book.markBorrowed("Alice");
    expect(book.getStatus()).toBe("borrowed");
    expect(book.getInfo()).toContain("Borrowed by Alice");
  });

  it("повторна позика кидає Already borrowed by <name>", () => {
    const book = new Book("1", "T", "A", 2000, "fantasy");
    book.markBorrowed("Bob");
    expect(() => book.markBorrowed("Charlie")).toThrow("Already borrowed by Bob");
  });

  it("markReturned скидає статус та borrowedBy", () => {
    const book = new Book("1", "T", "A", 2000, "dystopian");
    book.markBorrowed("Dave");
    book.markReturned();
    expect(book.getStatus()).toBe("available");
    expect(book.getInfo()).toContain("(Available)");
  });

  it("повторне повернення кидає Already available", () => {
    const book = new Book("1", "T", "A", 2000, "fiction");
    expect(() => book.markReturned()).toThrow("Already available");
  });

  it("getInfo() для доступної книги має формат Title - Author (Year), genre [Available]", () => {
    const book = new Book("1", "1984", "George Orwell", 1949, "dystopian");
    expect(book.getInfo()).toBe("1984 - George Orwell (1949), dystopian (Available)");
  });

  it("getInfo() для позиченої книги містить Borrowed by <name>", () => {
    const book = new Book("1", "1984", "George Orwell", 1949, "dystopian");
    book.markBorrowed("Alice");
    expect(book.getInfo()).toBe("1984 - George Orwell (1949), dystopian [Borrowed by Alice]");
  });
});
