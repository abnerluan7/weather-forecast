import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchPanel from "./SearchPanel";

describe("SearchPanel", () => {
  it("renders the search title and input", () => {
    render(<SearchPanel onSearch={vi.fn()} isLoading={false} />);

    expect(screen.getByText("Search")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Search by city")).toBeInTheDocument();
  });

  it("calls onSearch with trimmed query on form submit", async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();

    render(<SearchPanel onSearch={onSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText("Search by city");
    await user.type(input, "  Chicago  ");
    await user.keyboard("{Enter}");

    expect(onSearch).toHaveBeenCalledWith("Chicago");
  });

  it("does not call onSearch when input is empty", async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();

    render(<SearchPanel onSearch={onSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText("Search by city");
    await user.click(input);
    await user.keyboard("{Enter}");

    expect(onSearch).not.toHaveBeenCalled();
  });

  it("disables input when loading", () => {
    render(<SearchPanel onSearch={vi.fn()} isLoading={true} />);

    expect(screen.getByPlaceholderText("Search by city")).toBeDisabled();
  });

  it("renders the disclaimer text", () => {
    render(<SearchPanel onSearch={vi.fn()} isLoading={false} />);

    expect(
      screen.getByText(/The information provided by this weather application/i)
    ).toBeInTheDocument();
  });
});
