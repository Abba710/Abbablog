import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const x = url.searchParams.get("x");
  const y = url.searchParams.get("y");

  const response = (value: string) =>
    new Response(value, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });

  if (!x || !y || !/^\d+$/.test(x) || !/^\d+$/.test(y)) {
    return response("NaN");
  }

  const a = BigInt(x);
  const b = BigInt(y);

  if (a <= 0n || b <= 0n) return response("NaN");

  function gcd(a: bigint, b: bigint): bigint {
    while (b !== 0n) {
      [a, b] = [b, a % b];
    }
    return a;
  }

  return response(((a / gcd(a, b)) * b).toString());
};
