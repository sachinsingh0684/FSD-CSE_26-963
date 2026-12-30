const $ = (id) => document.getElementById(id);
let books = [];
let editingId = null;

async function api(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

async function load() {
  try { books = await api('/api/books'); render(); }
  catch (e) { $('message').textContent = e.message; }
}

function button(text, className, onClick) {
  const b = document.createElement('button');
  b.textContent = text;
  b.className = className;
  b.onclick = onClick;
  return b;
}

function render() {
  const q = $('search').value.toLowerCase();
  const shown = books.filter(b => `${b.title} ${b.author}`.toLowerCase().includes(q));
  $('list').replaceChildren(...shown.map(book => {
    const li = document.createElement('li');
    const info = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = book.title;
    info.append(title, document.createElement('br'), `${book.author}, ${book.year}`);
    li.append(info,
      button('Edit', 'quiet', () => edit(book)),
      button('Delete', 'danger', () => remove(book)));
    return li;
  }));
  if (!shown.length) $('list').textContent = 'No books found.';
}

function edit(book) {
  editingId = book.id;
  ['title', 'author', 'year'].forEach(k => $(k).value = book[k]);
  $('heading').textContent = 'Update book';
  $('save').textContent = 'Save changes';
  $('cancel').hidden = false;
  $('title').focus();
}

function reset() {
  editingId = null;
  $('form').reset();
  $('heading').textContent = 'Add a book';
  $('save').textContent = 'Add book';
  $('cancel').hidden = true;
}

async function remove(book) {
  if (!confirm(`Delete "${book.title}"?`)) return;
  try {
    await api(`/api/books/${book.id}`, 'DELETE');
    if (editingId === book.id) reset();
    $('message').textContent = 'Book deleted';
    load();
  } catch (e) { $('message').textContent = e.message; }
}

$('form').onsubmit = async (event) => {
  event.preventDefault();
  const body = { title: $('title').value, author: $('author').value, year: $('year').value };
  try {
    if (editingId) await api(`/api/books/${editingId}`, 'PUT', body);
    else await api('/api/books', 'POST', body);
    $('message').textContent = editingId ? 'Changes saved' : 'Book added';
    reset();
    load();
  } catch (e) { $('message').textContent = e.message; }
};
$('cancel').onclick = reset;
$('search').oninput = render;
load();
