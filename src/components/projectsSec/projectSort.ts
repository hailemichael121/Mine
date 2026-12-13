type SortableProject = {
  id: number;
  featured?: boolean;
  showcaseOrder?: number;
};

/** Featured secular / flagship work first, then explicit showcase order, then id. */
export function compareProjectsForShowcase(a: SortableProject, b: SortableProject): number {
  const af = a.featured === true ? 0 : 1;
  const bf = b.featured === true ? 0 : 1;
  if (af !== bf) return af - bf;

  const ao = a.showcaseOrder ?? 999;
  const bo = b.showcaseOrder ?? 999;
  if (ao !== bo) return ao - bo;

  return a.id - b.id;
}