// What there is to filter by, and what the view is filtered by now, for both headers.

/** The filters worth offering. One that cannot narrow anything is left out, unless the view is
 * filtered by it: no values, or a single one that every photograph has. */
export function offered(facets, filters) {
  const narrows = ({ options }) =>
    options.length > 1 || (options.length === 1 && options[0].count < facets.total);
  return (facets?.dimensions ?? []).filter(
    (dimension) => narrows(dimension) || filters[dimension.name]?.length,
  );
}

/** Every value the view filters on, so each can be dropped without opening the panel. */
export function chosen(dimensions, filters) {
  return dimensions.flatMap((dimension) =>
    (filters[dimension.name] ?? []).map((value) => ({
      dimension: dimension.name,
      value,
      title: dimension.title,
      label: dimension.options.find((option) => option.value === value)?.label ?? String(value),
    })),
  );
}
