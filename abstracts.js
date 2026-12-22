/* The homepage abstracts use native <details> elements.
   This file only handles LaTeX. KaTeX is stored locally in assets/katex,
   and is loaded the first time a visitor opens an abstract containing math. */

let mathLibrary;

function loadScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = path;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadMathLibrary() {
  if (!mathLibrary) {
    const stylesheetReady = new Promise((resolve, reject) => {
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = 'assets/katex/katex.min.css';
      stylesheet.onload = resolve;
      stylesheet.onerror = reject;
      document.head.appendChild(stylesheet);
    });

    mathLibrary = Promise.all([
      stylesheetReady,
      loadScript('assets/katex/katex.min.js')
        .then(() => loadScript('assets/katex/contrib/auto-render.min.js'))
    ]);
  }

  return mathLibrary;
}

async function renderAbstract(details) {
  const abstract = details.querySelector('.abstract');

  // Plain-text abstracts need no math library. Render each mathematical abstract once.
  if (!details.open || !abstract || abstract.dataset.mathRendered ||
      !/[\\$]/.test(abstract.textContent)) {
    return;
  }

  try {
    await loadMathLibrary();
    if (abstract.dataset.mathRendered) return;

    window.renderMathInElement(abstract, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
    abstract.dataset.mathRendered = 'true';
  } catch (error) {
    // Keep the original text and LaTeX readable if the library cannot be loaded.
    console.warn('The abstract math could not be rendered.', error);
  }
}

document.querySelectorAll('.abstract-details').forEach(details => {
  details.addEventListener('toggle', () => renderAbstract(details));
  renderAbstract(details);
});
