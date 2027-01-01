// 基本動作のテスト（npm test で実行）
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

beforeEach(() => localStorage.clear());

test("単語を追加すると一覧と学習画面に表示される", async () => {
  render(<App />);

  fireEvent.change(await screen.findByPlaceholderText(/単語/), { target: { value: "apple" } });
  fireEvent.change(screen.getByPlaceholderText(/意味/), { target: { value: "りんご" } });
  fireEvent.click(screen.getByText("追加"));

  expect(await screen.findByText("apple")).toBeInTheDocument();
  expect(screen.getByText("単語一覧（1語）")).toBeInTheDocument();

  // 学習画面でカードをめくる
  fireEvent.click(screen.getByText("学習"));
  fireEvent.click(screen.getByText("apple"));
  expect(screen.getByText("りんご")).toBeInTheDocument();
});
