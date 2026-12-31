export default function decorate(block) {
  [...block.children].forEach((row) => {
    // 1. Extract the two cells authored in DA (Question | Answer)
    const [labelCell, bodyCell] = [...row.children];

    // 2. Build native <details> / <summary> elements
    const details = document.createElement('details');
    details.className = 'accordion-item';

    const summary = document.createElement('summary');
    summary.className = 'accordion-item-label';
    summary.append(...labelCell.childNodes);

    bodyCell.className = 'accordion-item-body';

    // 3. Assemble and replace the raw table row
    details.append(summary, bodyCell);
    row.replaceWith(details);
  });
}
