// Kitoblar ma'lumotlari
const books = [
    { id: 1, title: "O'tkan Kunlar", author: "Abdulla Qodiriy", category: "Roman", cover: "📖"},
    { id: 2, title: "Kecha va Kunduz", author: "Cho'lpon", category: "Roman", cover: "📚" 
    },
    { id: 3, title: "Sariq Devni Minib", author: "Xudoyberdi To'xtaboyev", category: "Hikoya", cover: "📕" },
    { id: 4, title: "Navoiy", author: "Oybek", category: "Roman", cover: "📗" },
    { id: 5, title: "Dunyoning Ishlari", author: "Utkir Hoshimov", category: "Roman", cover: "📘" },
    { id: 6, title: "Temur Tuzuklari", author: "Amir Temur", category: "Tarix", cover: "📙" },
    { id: 7, title: "Boburnoma", author: "Zahiriddin Muhammad Bobur", category: "Tarix", cover: "📓" },
    { id: 8, title: "Xamsa", author: "Alisher Navoiy", category: "She'riyat", cover: "📔" }
];

// Kitoblarni sahifaga joylashtirish
function displayBooks(booksToDisplay) {
    const booksContainer = document.getElementById('booksContainer');
    booksContainer.innerHTML = '';

    booksToDisplay.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
                    <div class="book-cover">${book.cover}</div>
                    <div class="book-info">
                        <h3 class="book-title">${book.title}</h3>
                        <p class="book-author">${book.author}</p>
                        <span class="book-category">${book.category}</span>
                        <button class="btn" style="width: 100%; margin-top: 10px;" onclick="reserveBook(${book.id})">Bron qilish</button>
                    </div>
                `;
        booksContainer.appendChild(bookCard);
    });
}

// Dastlabki kitoblarni ko'rsatish
displayBooks(books);

// Qidiruv funksiyasi
document.getElementById('searchBtn').addEventListener('click', performSearch);
document.getElementById('searchInput').addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    if (searchTerm.trim() === '') {
        displayBooks(books);
        return;
    }

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.category.toLowerCase().includes(searchTerm)
    );

    displayBooks(filteredBooks);
}

// Kitob bron qilish funksiyasi
function reserveBook(bookId) {
    const book = books.find(b => b.id === bookId);
    alert(`"${book.title}" kitobi bron qilindi! Tez orada siz bilan bog'lanamiz.`);
}
