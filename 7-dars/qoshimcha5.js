let books = [
  { nom: "kitob", narx: 25000 },
  { nom: "qalam", narx: 1000 },
  { nom: "daftar", narx: 5000 },
  { nom: "oʻchirgʻich", narx: 2000 },
];
books.sort((item, item2) => item2.narx - item.narx);
console.log(books);
