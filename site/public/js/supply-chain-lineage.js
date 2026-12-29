(() => {
  const stage = document.querySelector('[data-lineage-stage]');
  if (!stage) return;
  const detail = document.querySelector('[data-lineage-detail]');
  const parents = JSON.parse(stage.dataset.lineageParents || '{}');
  const nodes = Array.from(stage.querySelectorAll('[data-lineage-node]'));
  const edges = Array.from(stage.querySelectorAll('[data-lineage-edge]'));
  const labels = Array.from(stage.querySelectorAll('[data-lineage-edge-label]'));
  const renderDetail = (title, meta, body) => {
    if (!detail) return;
    const titleEl = document.createElement('strong');
    titleEl.textContent = title;
    const metaEl = document.createElement('span');
    metaEl.textContent = meta;
    if (body) {
      const bodyEl = document.createElement('p');
      bodyEl.textContent = body;
      detail.replaceChildren(titleEl, metaEl, bodyEl);
    } else {
      detail.replaceChildren(titleEl, metaEl);
    }
  };

  const ancestry = (id) => {
    const chain = [];
    const stack = [id];
    const seen = new Set();
    while (stack.length > 0) {
      const current = stack.pop();
      if (!current || seen.has(current)) continue;
      seen.add(current);
      chain.push(current);
      const lineageParents = Array.isArray(parents[current]) ? parents[current] : [parents[current]].filter(Boolean);
      stack.push(...lineageParents);
    }
    return chain;
  };

  const clear = () => {
    nodes.forEach((node) => node.classList.remove('is-lit', 'is-dim'));
    edges.forEach((edge) => edge.classList.remove('is-lit', 'is-dim'));
    labels.forEach((label) => label.classList.remove('is-lit'));
    renderDetail('Hover a strain', 'Targets and incidents live one layer down; this page traces family genealogy.');
  };

  const focusLineage = (button) => {
    const chain = ancestry(button.dataset.lineageNode);
    const activeNodes = new Set(chain);
    const activeEdges = new Set();
    chain.forEach((child) => {
      const lineageParents = Array.isArray(parents[child]) ? parents[child] : [parents[child]].filter(Boolean);
      lineageParents.forEach((parent) => activeEdges.add(`${child}->${parent}`));
    });
    nodes.forEach((node) => {
      const active = activeNodes.has(node.dataset.lineageNode);
      node.classList.toggle('is-lit', active);
      node.classList.toggle('is-dim', !active);
    });
    edges.forEach((edge) => {
      const active = activeEdges.has(edge.dataset.lineageEdge);
      edge.classList.toggle('is-lit', active);
      edge.classList.toggle('is-dim', !active);
    });
    labels.forEach((label) => label.classList.toggle('is-lit', activeEdges.has(label.dataset.lineageEdgeLabel)));
    renderDetail(
      button.dataset.lineageName || 'Unknown strain',
      `${button.dataset.lineageMeta || 'unknown'} · ${button.dataset.lineageConfidence || 'unknown'}`,
      button.dataset.lineageDetail || ''
    );
  };

  nodes.forEach((node) => {
    node.addEventListener('mouseenter', () => focusLineage(node));
    node.addEventListener('focus', () => focusLineage(node));
    node.addEventListener('click', () => focusLineage(node));
  });
  stage.addEventListener('mouseleave', clear);
})();
