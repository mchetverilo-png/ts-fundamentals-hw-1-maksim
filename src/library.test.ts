import { describe, it, expect } from "vitest";
import { Book } from "./book.js";
import { Library } from "./library.js";

describe("Library", () => {
  it("add додає книгу", () => {
    const lib = new Library();
    const book = new Book("1", "T", "A", 2000, "fiction");
    lib.add(book);
    expect(lib.listAll()).toHaveLength(1);
    expect(lib.listAll()[0].id).toBe("1");
  });

  it("add з дублікатом id кидає Item already exists", () => {
    const lib = new Library();
    lib.add(new Book("1", "T1", "A1", 2000, "fiction"));
    expect(() => lib.add(new Book("1", "T2", "A2", 2001, "science"))).toThrow(
      "Item already exists"
    );
  });

  it("remove видаляє книгу", () => {
    const lib = new Library();
    lib.add(new Book("1", "T", "A", 2000, "fiction"));
    lib.remove("1");
    expect(lib.listAll()).toHaveLength(0);
  });

  it("remove неіснуючої книги кидає Book not found", () => {
    const lib = new Library();
    expect(() => lib.remove("missing")).toThrow("Book not found");
  });

  it("remove позиченої книги кидає Cannot remove borrowed item", () => {
    const lib = new Library();
    lib.add(new Book("1", "T", "A", 2000, "fiction"));
    lib.borrow("1", "Alice");
    expect(() => lib.remove("1")).toThrow("Cannot remove borrowed item");
  });

  it("listAll повертає всі книги", () => {
    const lib = new Library();
    lib.add(new Book("1", "T1", "A1", 2000, "fiction"));
    lib.add(new Book("2", "T2", "A2", 2001, "science"));
    expect(lib.listAll()).toHaveLength(2);
  });

  it("listAvailable повертає лише доступні", () => {
    const lib = new Library();
    lib.add(new Book("1", "T1", "A1", 2000, "fiction"));
    lib.add(new Book("2", "T2", "A2", 2001, "science"));
    lib.borrow("1", "Alice");
    const available = lib.listAvailable();
    expect(available).toHaveLength(1);
    expect(available[0].id).toBe("2");
  });

  it("borrow неіснуючої книги кидає Book not found", () => {
    const lib = new Library();
    expect(() => lib.borrow("missing", "Alice")).toThrow("Book not found");
  });

  it("borrow делегує помилку Already borrowed by <name>", () => {
    const lib = new Library();
    lib.add(new Book("1", "T", "A", 2000, "fiction"));
    lib.borrow("1", "Bob");
    expect(() => lib.borrow("1", "Charlie")).toThrow("Already borrowed by Bob");
  });

  it("return неіснуючої книги кидає Book not found", () => {
    const lib = new Library();
    expect(() => lib.return("missing")).toThrow("Book not found");
  });

  it("return делегує помилку Already available", () => {
    const lib = new Library();
    lib.add(new Book("1", "T", "A", 2000, "fiction"));
    expect(() => lib.return("1")).toThrow("Already available");
  });
});
