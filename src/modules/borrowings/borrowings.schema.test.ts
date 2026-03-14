import { checkoutSchema, returnSchema } from "./borrowings.schema";

describe("Borrowings schema", () => {
  const validCheckout = {
    borrower_id: 1,
    book_id: 2,
    due_date: "2030-01-01T00:00:00.000Z",
  };

  it("valid checkout object should pass", () => {
    const checkout = checkoutSchema.parse(validCheckout);
    expect(checkout.borrower_id).toBe(1);
  });

  it("invalid borrower_id should fail", () => {
    expect(() =>
      checkoutSchema.parse({ ...validCheckout, borrower_id: 0 }),
    ).toThrow();
  });

  it("valid return object should pass", () => {
    const validReturn = { borrowing_id: 10 };
    const ret = returnSchema.parse(validReturn);
    expect(ret.borrowing_id).toBe(10);
  });

  it("invalid return ID should fail", () => {
    expect(() => returnSchema.parse({ borrowing_id: -1 })).toThrow();
  });
});
