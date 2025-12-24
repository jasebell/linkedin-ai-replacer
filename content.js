(function () {
  const replacement = "stochastic random numbers";
  const targetRegex = /\bAI\b/g;

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (targetRegex.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(targetRegex, replacement);
      }
    } else {
      for (let child of node.childNodes) {
        walk(child);
      }
    }
  }

  walk(document.body);
})();
