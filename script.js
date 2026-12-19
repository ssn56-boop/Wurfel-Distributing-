// Wurfel site scripts. This file is loaded on every page.

// 1) Services dropdown: opens on click or tap. (On a computer it also opens on hover, handled in the CSS.)
document.querySelectorAll('.dropdown-toggle').forEach(function (button) {
  button.addEventListener('click', function (event) {
    event.stopPropagation();
    var dropdown = button.parentElement;
    var isOpen = dropdown.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

// Clicking anywhere else closes the dropdown
document.addEventListener('click', function () {
  document.querySelectorAll('.dropdown.open').forEach(function (dropdown) {
    dropdown.classList.remove('open');
  });
});

// 2) Photo galleries: Previous / Next click-through
document.querySelectorAll('.gallery').forEach(function (gallery) {
  var slides = gallery.querySelectorAll('.slide');
  var counter = gallery.querySelector('.counter');
  var current = 0;
  if (slides.length === 0) return;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === current);
    });
    if (counter) counter.textContent = (current + 1) + ' / ' + slides.length;
  }

  gallery.querySelector('.prev').addEventListener('click', function () { show(current - 1); });
  gallery.querySelector('.next').addEventListener('click', function () { show(current + 1); });
  show(0);
});

// 3) Customer reviews
// Add one entry per review. Copy a block (including the braces and the comma),
// paste it below the others, and fill in the details. Delete the placeholder once you have real reviews.
var reviews = [
  {
    name: "Customer Name",
    handle: "",                       // optional, e.g. "acmeWarehouse"; leave "" to hide it
    date: "Month Day, Year",
    text: "[Replace with real customer feedback]"
  }
];

function initials(name) {
  return name.split(' ')
    .map(function (word) { return word.charAt(0); })
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

var reviewList = document.getElementById('review-list');
if (reviewList) {
  if (reviews.length === 0) {
    var empty = document.createElement('p');
    empty.textContent = 'Customer reviews coming soon.';
    reviewList.appendChild(empty);
  }

  reviews.forEach(function (review) {
    var card = document.createElement('article');
    card.className = 'tweet';

    var avatar = document.createElement('div');
    avatar.className = 'tweet-avatar';
    avatar.textContent = initials(review.name);

    var body = document.createElement('div');
    body.className = 'tweet-body';

    var head = document.createElement('div');
    head.className = 'tweet-head';

    var name = document.createElement('strong');
    name.textContent = review.name;

    var meta = document.createElement('span');
    meta.className = 'tweet-meta';
    meta.textContent = (review.handle ? ' @' + review.handle : '') + ' \u00B7 ' + review.date;

    head.appendChild(name);
    head.appendChild(meta);

    var text = document.createElement('p');
    text.className = 'tweet-text';
    text.textContent = review.text;

    body.appendChild(head);
    body.appendChild(text);
    card.appendChild(avatar);
    card.appendChild(body);
    reviewList.appendChild(card);
  });
}
