import { computePrimes, computePrimesCached } from "@/lib/primes";

const LIMIT = 1_000_000;

export default async function PrimesStats() {
  const uncachedStart = performance.now();
  computePrimes(LIMIT);
  const uncachedMs = (performance.now() - uncachedStart).toFixed(1);

  const cachedStart = performance.now();
  const result = await computePrimesCached(LIMIT);
  const cachedMs = (performance.now() - cachedStart).toFixed(1);

  return (
    <section className="mt-16 rounded-xl border border-gray-200 bg-gray-50 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-1">
        unstable_cache — Sieve of Eratosthenes
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        All prime numbers up to {LIMIT.toLocaleString()}
      </p>

      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-lg bg-white border border-gray-200 p-4">
          <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Count
          </dt>
          <dd className="mt-1 text-2xl font-bold text-gray-900">
            {result.count.toLocaleString()}
          </dd>
        </div>

        <div className="rounded-lg bg-white border border-gray-200 p-4">
          <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Sum
          </dt>
          <dd className="mt-1 text-2xl font-bold text-gray-900">
            {result.sum.toLocaleString()}
          </dd>
        </div>

        <div className="rounded-lg bg-white border border-gray-200 p-4">
          <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Without cache
          </dt>
          <dd className="mt-1 text-2xl font-bold text-red-600">
            {uncachedMs} ms
          </dd>
        </div>

        <div className="rounded-lg bg-white border border-gray-200 p-4">
          <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            With cache
          </dt>
          <dd className="mt-1 text-2xl font-bold text-green-600">
            {cachedMs} ms
          </dd>
        </div>
      </dl>
    </section>
  );
}
