export function Section(title, description) {
  const section = document.createElement('section');
  
  const h2 = document.createElement('h2');
  h2.textContent = title;
  section.appendChild(h2);

  if (description) {
    const p = document.createElement('p');
    p.textContent = description;
    section.appendChild(p);
  }

  return section;
}