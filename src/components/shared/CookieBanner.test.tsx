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

describe("aviso nas páginas de anúncio", () => {
  it("sai da frente enquanto a pessoa preenche o formulário", () => {
    localStorage.clear();
    vi.useFakeTimers();
    window.history.pushState({}, "", "/visita/kids");
    render(
      <>
        <CookieBanner />
        <form>
          <input aria-label="Seu nome" />
        </form>
      </>,
    );
    act(() => void vi.advanceTimersByTime(5000));
    expect(screen.queryByText(/usamos cookies/i)).not.toBeNull();
    act(() => screen.getByLabelText("Seu nome").focus());
    expect(screen.queryByText(/usamos cookies/i)).toBeNull();
    act(() => {
      screen.getByLabelText("Seu nome").blur();
      vi.advanceTimersByTime(10);
    });
    expect(screen.queryByText(/usamos cookies/i)).not.toBeNull();
    window.history.pushState({}, "", "/");
  });
});
