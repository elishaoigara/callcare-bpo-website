// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import LegalFooter from "../client/src/components/LegalFooter";
import SiteCredit from "../client/src/components/SiteCredit";

afterEach(cleanup);

it("credits the developer with a safe external portfolio link", () => {
  render(<SiteCredit />);
  const link = screen.getByRole("link", { name: /Elisha Lambert/i });
  expect(link.getAttribute("href")).toBe(
    "https://portfolio-site-elisha-oigaras-projects.vercel.app"
  );
  expect(link.getAttribute("target")).toBe("_blank");
  expect(link.getAttribute("rel")).toBe("noopener noreferrer");
});

it("keeps the credit in the site-wide legal footer", () => {
  render(<LegalFooter />);
  expect(
    screen.getByRole("link", { name: /Elisha Lambert/i })
  ).toBeTruthy();
});
