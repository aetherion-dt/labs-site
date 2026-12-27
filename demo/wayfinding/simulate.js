// Replay CPython's choice() stream, including rejected draws, so that the page
// and lab.py walk the same 100 visitors.
export function simulate(siteData, signs, rule) {
  const { graph, streams, distance, arrow, view } = siteData;
  const runs = streams.map((stream, t) => {
    const seen = new Set(
      signs.flatMap((id, slot) =>
        rule === 1 && slot === t % signs.length ? [] : view[id],
      ),
    );
    let cursor = 0,
      wrong = 0,
      node = 24;
    const path = [node],
      visits = Array(graph.length).fill(0);
    visits[node]++;
    while (node !== 5 && path.length <= 24) {
      let next = arrow[node];
      if (!seen.has(node)) {
        let options = graph[node].filter((j) => j !== path.at(-2));
        if (!options.length) options = graph[node];
        if (rule === 2) {
          const min = Math.min(...options.map((j) => visits[j]));
          options = options.filter((j) => visits[j] === min);
        }
        const shift = 3 - (32 - Math.clz32(options.length));
        let index;
        do {
          if (cursor >= stream.length) throw Error("Incomplete choice stream");
          index = Number(stream[cursor++]) >> shift;
        } while (index >= options.length);
        next = options[index];
      }
      if (distance[next] > distance[node]) wrong++;
      visits[next]++;
      path.push(next);
      node = next;
    }
    return [
      path,
      wrong,
      node === 5 ? (path.length - 1 - distance[24]) * 8 : null,
    ];
  });
  const arrivals = runs.filter((r) => r[2] !== null);
  return {
    miss: runs.length - arrivals.length,
    wrong: runs.reduce((sum, r) => sum + r[1], 0) / runs.length,
    extra: arrivals.length
      ? arrivals.reduce((sum, r) => sum + r[2], 0) / arrivals.length
      : null,
    runs,
  };
}
