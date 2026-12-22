import data from "@/data/animals.json";
export type Animal = typeof data[number];
export const localAnimals = data as Animal[];
export async function fetchAnimals(params = ""): Promise<Animal[]> {
  try {
    const res = await fetch(`/api/animals${params}`, { cache: "no-store" });
    if (!res.ok) throw new Error("api");
    return await res.json();
  } catch {
    let result = [...localAnimals];
    const q = new URLSearchParams(params.replace("?", ""));
    if (q.get("type") && q.get("type") !== "All") result = result.filter(a => a.type === q.get("type"));
    if (q.get("search")) result = result.filter(a => (a.name + a.breed + a.location).toLowerCase().includes(q.get("search")!.toLowerCase()));
    if (q.get("sort") === "price-asc") result.sort((a,b)=>a.price-b.price);
    if (q.get("sort") === "price-desc") result.sort((a,b)=>b.price-a.price);
    return result;
  }
}
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");
