import { createBookSchema } from "./books.schema";

describe("Books schema", () => {
  const validBook = {
    title: "Test Driven Development",
    author: "Kent Beck",
    isbn: "978-0321146533",
    quantity: 10,
    shelf_location: "A1",
  };

  it("should validate a valid book", () => {
    const book = createBookSchema.parse(validBook);
    expect(book.title).toBe(validBook.title);
  });

  it("should reject invalid quantity", () => {
    expect(() =>
      createBookSchema.parse({ ...validBook, quantity: -1 }),
    ).toThrow();
  });
});
