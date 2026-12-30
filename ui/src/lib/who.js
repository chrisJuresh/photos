// Who is in the selected photographs, and which of them the bar offers to take off by name.

/**
 * `all` is everybody there, whoever the view is filtered to first. `one` is who a single press is
 * about: the only one there, or the only one of them the view is filtered to. `theirs` is whether
 * the view is one person's, which is where wrong ones are looked for. It is known before `people` is.
 * @param {{id: number, name: string, photos: number, face: number}[]} people
 * @param {Record<string, string[]>} filters
 */
export function choices(people, filters) {
  const asked = people.filter((one) => filters.person?.includes(String(one.id)));
  const all = [...asked, ...people.filter((one) => !asked.includes(one))];
  const one = all.length === 1 || asked.length === 1 ? all[0] : null;
  return { all, one, theirs: filters.person?.length === 1 && Number(filters.person[0]) > 0 };
}

/** What to look at after an answer: the same, without anybody who is in no photograph any more.
 * `anyone` are the people there still are to filter by. */
export function stillThere(filters, anyone) {
  const wanted = filters.person ?? [];
  const left = wanted.filter((value) => anyone.includes(value));
  return left.length === wanted.length ? null : left;
}
