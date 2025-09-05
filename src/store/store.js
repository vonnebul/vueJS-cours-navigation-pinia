import { defineStore } from "pinia";

export const storeExample = defineStore( "exemple" ,{
    state: () => ({
        count: JSON.parse(localStorage.getItem("compteur")),
        message: "hello"
    }),
    actions: {
        increment(){
            localStorage.setItem("compteur", ++this.count)
        }
    },
    getters:{
        double: (state) => state.count * 2
    }
})