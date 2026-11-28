/* Site behaviour: current-nav marker, blog year buttons, reading progress. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;

  function ready(fn) { doc.readyState === 'loading' ? doc.addEventListener('DOMContentLoaded', fn) : fn(); }

  function hasDirectText(element) {
    return Array.prototype.some.call(element.childNodes, function (node) {
      return node.nodeType === 3 && node.textContent.trim();
    });
  }

  function enhanceImageViewer(content) {
    var overlay = doc.getElementById('lightbox-overlay');
    var fullImage = doc.getElementById('lightbox-img');
    if (!overlay || !fullImage) return;

    var close = doc.createElement('button');
    close.type = 'button';
    close.className = 'lightbox-close';
    close.textContent = 'Close';
    overlay.appendChild(close);
    overlay.classList.add('lightbox-keyboard');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Image viewer');
    overlay.setAttribute('aria-modal', 'true');
    var source;

    function closeViewer() {
      overlay.classList.remove('active');
      if (source) source.focus();
    }

    overlay.addEventListener('click', closeViewer);
    overlay.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeViewer();
      if (event.key === 'Tab') {
        event.preventDefault();
        close.focus();
      }
    });

    Array.prototype.forEach.call(content.querySelectorAll('img'), function (image) {
      if (image.closest && image.closest('a, button')) return;
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      var description = image.alt && image.alt.toLowerCase() !== 'alt text' ? image.alt : '';
      image.setAttribute('aria-label', description ? 'Enlarge image: ' + description : 'Enlarge image');
      image.addEventListener('click', function () {
        source = image;
        fullImage.alt = description;
        fullImage.src = image.currentSrc || image.src;
        overlay.classList.add('active');
        close.focus();
      });
      image.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        image.click();
      });
    });
  }

  function enhanceArticle(article) {
    var header = article.querySelector('.post-header');
    var content = article.querySelector('.post-content');
    if (!header || !content) return;

    if (!header.querySelector('.post-back')) {
      var back = doc.createElement('a');
      back.className = 'post-back';
      back.href = '/blog/';
      back.textContent = 'All articles';
      header.insertBefore(back, header.firstChild);
    }

    var footer = article.querySelector('.site-footer');
    if (footer && !footer.children.length && !footer.textContent.trim()) footer.hidden = true;
    enhanceImageViewer(content);

    var blocks = Array.prototype.slice.call(content.children);
    var mediaOnly = blocks.length && !hasDirectText(content) && blocks.every(function (block) {
      if (block.tagName === 'IMG') return true;
      if (!/^(P|FIGURE)$/.test(block.tagName) || hasDirectText(block)) return false;
      var children = Array.prototype.slice.call(block.children);
      return children.filter(function (child) { return child.tagName === 'IMG'; }).length === 1 &&
        children.every(function (child) { return /^(IMG|FIGCAPTION)$/.test(child.tagName); });
    });

    if (mediaOnly) {
      article.classList.add('post--media');
      if (blocks.length > 1) article.classList.add('post--gallery');
      return;
    }

    var headings = content.querySelectorAll('h1, h2, h3, h4');
    if (headings.length < 3) return;

    var toc = doc.createElement('details');
    toc.className = 'post-toc';
    toc.open = typeof matchMedia === 'function' && matchMedia('(min-width: 900px)').matches;
    var title = doc.createElement('summary');
    title.textContent = 'On this page';
    toc.appendChild(title);
    var list = doc.createElement('ul');
    toc.appendChild(list);
    Array.prototype.forEach.call(headings, function (heading, index) {
      if (!heading.textContent.trim()) return;
      if (!heading.id) {
        var id = 'article-section-' + (index + 1);
        while (doc.getElementById(id)) id += '-section';
        heading.id = id;
      }
      var item = doc.createElement('li');
      var link = doc.createElement('a');
      link.href = '#' + encodeURIComponent(heading.id);
      link.textContent = heading.textContent.trim();
      item.appendChild(link);
      list.appendChild(item);
    });
    if (list.children.length >= 3) content.parentNode.insertBefore(toc, content);
  }

  ready(function () {
    /* nav: mark current section */
    var path = location.pathname.replace(/index\.html$/, '');
    doc.querySelectorAll('.site-nav a').forEach(function (a) {
      var h = a.getAttribute('href');
      if (h === path || (h !== '/' && path.indexOf(h) === 0)) a.setAttribute('aria-current', 'page');
    });

    /* blog list: year buttons above the list */
    var yp = doc.getElementById('year-pagination'), pl = doc.getElementById('posts-list');
    if (yp && pl) pl.parentNode.insertBefore(yp, pl);

    var article = doc.querySelector('article.post');
    if (article && path.indexOf('/blog/') === 0) enhanceArticle(article);

    /* reading progress */
    var pr = doc.createElement('div'); pr.className = 'prog'; doc.body.appendChild(pr);
    function progress() {
      var h = root.scrollHeight - innerHeight;
      pr.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    }
    addEventListener('scroll', progress, { passive: true }); progress();
  });
})();
