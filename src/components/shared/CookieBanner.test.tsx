import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CookieBanner } from "./CookieBanner";

const tags = () => document.querySelectorAll('script[src*="googletagmanager"]').length;

describe("aviso de cookies", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  it("aparece só depois de 5 segundos e recusar não carrega nada", () => {
    render(<CookieBanner />);
    act(() => void vi.advanceTimersByTime(4900));
    expect(screen.queryByText(/usamos cookies/i)).toBeNull();
    act(() => void vi.advanceTimersByTime(200));
    fireEvent.click(screen.getByRole("button", { name: "Recusar" }));
    expect(tags()).toBe(0);
    expect(localStorage.getItem("growup-cookies")).toBe("recusado");
  });

  it("aceitar carrega as tags e guarda a escolha", () => {
    render(<CookieBanner />);
    act(() => void vi.advanceTimersByTime(5000));
    fireEvent.click(screen.getByRole("button", { name: "Aceitar" }));
    expect(tags()).toBe(2);
    expect(localStorage.getItem("growup-cookies")).toBe("aceito");
    expect(screen.queryByText(/usamos cookies/i)).toBeNull();
  });
});
