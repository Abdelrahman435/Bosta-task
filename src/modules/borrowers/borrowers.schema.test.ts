import { createBorrowerSchema, updateBorrowerSchema } from "./borrowers.schema";

describe("Borrowers schema", () => {
  const validBorrower = {
    name: "Alice",
    email: "alice@example.com",
  };

  it("valid borrower should pass", () => {
    const borrower = createBorrowerSchema.parse(validBorrower);
    expect(borrower.email).toBe(validBorrower.email);
  });

  it("invalid email should fail", () => {
    expect(() =>
      createBorrowerSchema.parse({ ...validBorrower, email: "not-an-email" }),
    ).toThrow();
  });

  it("update with optional field should pass", () => {
    const update = updateBorrowerSchema.parse({ name: "Bob" });
    expect(update.name).toBe("Bob");
  });

  it("update with invalid email should fail", () => {
    expect(() => updateBorrowerSchema.parse({ email: "bad" })).toThrow();
  });
});
