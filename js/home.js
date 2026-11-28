(function () {
  'use strict';

  var query = document.getElementById('query');
  var topic = document.getElementById('topic');
  var reset = document.getElementById('clear');
  var empty = document.getElementById('empty');
  var articles = document.querySelectorAll('.writing li');
  var theme = document.getElementById('theme');

  if (theme) {
    var root = document.documentElement;
    theme.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') !== 'dark';
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      theme.setAttribute('aria-pressed', String(dark));
      document.getElementById('theme-label').textContent = dark ? 'Light' : 'Dark';
      document.dispatchEvent(new Event('site-theme-change'));
    });
    theme.hidden = false;
  }

  function filterArticles() {
    var term = query.value.trim().toLowerCase();
    var hasMatches = false;
    for (var i = 0; i < articles.length; i++) {
      var article = articles[i];
      var title = article.querySelector('a').textContent.toLowerCase();
      var topicMatches = !topic.value || article.getAttribute('data-topic') === topic.value;
      var matches = topicMatches && title.indexOf(term) !== -1;
      article.hidden = !matches;
      hasMatches = hasMatches || matches;
    }
    empty.hidden = hasMatches;
  }

  query.addEventListener('input', filterArticles);
  topic.addEventListener('change', filterArticles);
  reset.addEventListener('click', function () {
    query.value = '';
    topic.value = '';
    filterArticles();
    query.focus();
  });
  filterArticles();
  query.parentNode.hidden = false;
})();
