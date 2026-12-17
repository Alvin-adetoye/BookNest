const books = JSON.parse(localStorage.getItem("books")) || []

const addBook = (event) => {
  event.preventDefault();
  const addBookTitle = document.getElementById("addBookTitle").value
  const addBookAuthor = document.getElementById("addBookAuthor").value
  const addBookCategory = document.getElementById("addBookCategory").value
  const addBookYear = document.getElementById("addBookYear").value
  const addBookCoverUrl = document.getElementById("addBookCoverUrl").value
  const addBookStatus = document.querySelector("input[name='status']:checked").value

  const book = {
    title: addBookTitle,
    author: addBookAuthor,
    category: addBookCategory,
    year: addBookYear,
    coverUrl: addBookCoverUrl,
    status: addBookStatus
  };
  books.push(book);
  // librarydisplay()
  localStorage.setItem("books", JSON.stringify(books))
  displayBooks()


  // document.getElementById("addBookTitle").value = ""
  // document.getElementById("addBookAuthor").value = ""
  // document.getElementById("addBookCategory").value = ""
  // document.getElementById("addBookYear").value = ""
  // document.getElementById("addBookCoverUrl").value = ""
  // document.querySelector("input[name='status']:checked").value = ""
  form.reset();
  document.getElementById("addBookModal").close();

}

const displayBooks = () => {
  libraryGrid.innerHTML = cards().join("")
  if (books.length > 0) {
    libraryEmpty.hidden = true;
    libraryPopulated.hidden = false;
  }
  else {
    libraryEmpty.hidden = false;
    libraryPopulated.hidden = true;
  }
}

const form = document.getElementById("addBookForm");
form.addEventListener("submit", addBook)

// console.log(books);

const cards = () => {
  return books.map((item, i) => {
    return `<article
              class="book-card library-card"
              data-book-id="${i + 1}"
              data-category="${item.category}"
              data-status="${item.status}"
              data-added="2026-12-08"
            >
              <div class="book-cover">
                <span class="badge badge-status">${item.status}</span>
                <button
                  class="card-more"
                  type="button"
                  aria-label="More options for ${item.title}"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <circle cx="5" cy="12" r="1.6" />
                    <circle cx="12" cy="12" r="1.6" />
                    <circle cx="19" cy="12" r="1.6" />
                  </svg>
                </button>
                <img
                  src="${item.coverUrl}"
                  alt="Cover of ${item.title}"
                  width="200"
                  height="300"
                  loading="lazy"
                />
              </div>
              <div class="book-meta">
                <div class="book-text">
                  <h3 class="book-title">${item.title}</h3>
                  <p class="book-author">${item.author}</p>
                </div>
                <span class="book-category">${item.category}</span>
              </div>
            </article>`
  })
}

displayBooks()