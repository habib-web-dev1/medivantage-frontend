import { useSearchParams } from "next/navigation";

export function useDirectory() {
  const params = useSearchParams();
  const search = params.get("q") ?? "";
  const category = params.get("category") || "All";
  const page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);
  const update = (q: string, group: string, number = 1) => {
    const url = new URL(window.location.href);
    url.search = "";
    if (q) url.searchParams.set("q", q);
    if (group !== "All") url.searchParams.set("category", group);
    if (number > 1) url.searchParams.set("page", String(number));
    window.history.replaceState(null, "", url);
  };
  return {
    search,
    category,
    page,
    setSearch: (value: string) => update(value, category),
    setCategory: (value: string) => update(search, value),
    setPage: (value: number) => update(search, category, value),
    clear: () => update("", "All"),
  };
}
