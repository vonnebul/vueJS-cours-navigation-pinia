<script setup>
import { storeExample } from '../store/store';

const compteur = storeExample()
</script>

<template>
    <div>
        Page d'accueil des posts: {{ compteur.count }}
    </br>
        <button @click="compteur.increment"> + </button>
    </br>
    
        <router-link :to="{name :'posts'}">Tous les posts</router-link>
    </div>
</template>