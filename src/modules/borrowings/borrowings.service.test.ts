import * as borrowingsService from "./borrowings.service";
import * as borrowingsRepo from "./borrowings.repository";

jest.mock("./borrowings.repository");

describe("Borrowings service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("checkoutBook should call repository checkoutBook", async () => {
    const data = { borrower_id: 1, book_id: 2 };
    (borrowingsRepo.checkoutBook as jest.Mock).mockResolvedValue({
      id: 1,
      ...data,
    });

    const result = await borrowingsService.checkoutBook(data as any);

    expect(borrowingsRepo.checkoutBook).toHaveBeenCalledWith(data);
    expect(result.id).toBe(1);
  });

  it("returnBook should call repository returnBook", async () => {
    const data = { borrowing_id: 5 };
    (borrowingsRepo.returnBook as jest.Mock).mockResolvedValue({
      id: 5,
      returned_date: new Date().toISOString(),
    });

    const result = await borrowingsService.returnBook(data as any);

    expect(borrowingsRepo.returnBook).toHaveBeenCalledWith(data.borrowing_id);
    expect(result.id).toBe(5);
  });
});
