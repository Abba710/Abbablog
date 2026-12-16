import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const x = Number(url.searchParams.get("x"));
  const y = Number(url.searchParams.get("y"));

  const response = (value: string) =>
    new Response(value, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });

  if (
    !Number.isSafeInteger(x) ||
    !Number.isSafeInteger(y) ||
    x <= 0 ||
    y <= 0
  ) {
    return response("NaN");
  }

  function gcd(a: number, b: number) {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  }

  return response(String((x / gcd(x, y)) * y));
};
