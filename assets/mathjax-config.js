// This file must load before the MathJax script in each page's <head>.
// Inline LaTeX: \( ... \). Display LaTeX: \[ ... \] or $$ ... $$.
// Single dollar signs are left as ordinary text, so prices are unaffected.
window.MathJax = {
  tex: {
    inlineMath: [['\\(', '\\)']],
    displayMath: [['\\[', '\\]'], ['$$', '$$']],
    processEscapes: true
  }
};
