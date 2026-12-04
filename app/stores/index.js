import { defineStore } from "pinia";
import { ref } from 'vue'
export const useIndexStore = defineStore("index",() => {
  
   const baseimgurl= "https://ivanshavliuga.github.io/simples/photos/booksshop/"
   const slider = [
      {
        bg: "banner_1.jpg",
        book: "book_1.jpg",
        author: "Lee Child",
        title: "A Wanted men",
        subtitle: "(Jack Reacher #17)",
      },
      {
        bg: "banner_2.jpg",
        book: "book_2.jpg",
        author: "Havinder Singh",
        title: "Can Love You Happy Twice",
        subtitle: "(The Hare Amber Eyes)",
      },
      {
        bg: "banner_3.jpg",
        book: "book_3.jpg",
        author: "Girichi Kundli",
        title: "Marathon Baba",
        subtitle: "(The Hare Amber Eyes)",
      },
    ]
   let user = {
      name: "Alex",
      country: "UK",
      total: 45,
      purchase: [1, 3, 5],
      like: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      authflag: true,
    }
    let playlist = []
    const books = ref([])
   function syncUser() {
      let total = 0;
      if (books.length) {
        for (let ind = 0; ind < user.purchase.length; ind++) {
          total += books[state.user.purchase[ind] - 1].price;
        }
      }
      user.total = total;
    }
    function setUser(user) {
      user = user || null;
    }
    function syncPlaylist(arr) {
      playlist = arr;
    }
    function syncBooks(b =  []) {
      console.log(b)
      books.value = [...b]
      console.log(books)
    }
    return {
      syncBooks, syncPlaylist, setUser, syncUser,
      user, books, playlist,slider,baseimgurl
    }
});
