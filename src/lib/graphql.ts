const GRAPHQL_ENDPOINT =
  process.env.GRAPHQL_ENDPOINT ??
  "https://graphqlstore.julienfroidefond.com/api/2024-01/graphql.json";

export type GqlOptions = {
  tags?: string[];
  revalidate?: number | false;
};

export async function gql<T>(
  query: string,
  variables?: Record<string, unknown>,
  { tags, revalidate = 3600 }: GqlOptions = {}
): Promise<T> {
  const start = performance.now();

  const nextOptions: { tags?: string[]; revalidate?: number } = {};
  if (tags) nextOptions.tags = tags;
  if (revalidate !== false) nextOptions.revalidate = revalidate;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: nextOptions,
  });

  console.log(
    `[graphql] fetch ${(performance.now() - start).toFixed(0)}ms`
  );

  if (!res.ok) {
    throw new Error(`GraphQL request failed: ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as { data?: T; errors?: unknown[] };

  if (json.errors?.length) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  }

  return json.data as T;
}
