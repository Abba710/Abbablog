import type { APIRoute } from "astro";

export const prerender = false; // <-- Обязательно для чтения query-параметров

export const GET: APIRoute = ({ url }) => {
  const x = Number(url.searchParams.get("x"));
  const y = Number(url.searchParams.get("y"));

  if (
    !Number.isSafeInteger(x) ||
    !Number.isSafeInteger(y) ||
    x <= 0 ||
    y <= 0
  ) {
    return Response.json("NaN");
  }

  function gcd(a: number, b: number) {
    while (b !== 0) {
      let remainder = a % b;
      a = b;
      b = remainder;
    }
    return a;
  }

  return Response.json(String((x / gcd(x, y)) * y));
};
