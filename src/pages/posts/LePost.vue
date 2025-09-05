<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { storeExample } from '../../store/store';

const compteur = storeExample()


    const props = defineProps({'id': String})
    const post = ref('');
    const route = useRoute();

    onMounted(async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/' + props.id)
        const data = await response.json();
        post.value = data; 
    });
</script>

<template>
        Page d'accueil des posts: {{ compteur.count }} : {{ compteur.double }}
    </br>
        <button @click="compteur.increment"> + </button>
    </br>
    <div>
        page post n°{{post.id}}
        {{ post.title }}
        <br/>
        
        <router-link :to="{name :'commentaires', params: { id: post.id }}" v-if="route.name !== 'commentaires'">
            Voir les commentaires
        </router-link>
        <router-view/>
        
    </div>
</template>

<style>
    
</style>