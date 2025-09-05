<script setup>
import { onMounted,ref } from 'vue';

    const props = defineProps({'id': String})

    const commentaires = ref([]);
    onMounted   (async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments?postId=' + props.id)
        const data = await response.json();
        commentaires.value = data; 
    });
</script>

<template>
    <div>
        page commentaires du post n°{{props.id}}
        <ul>
            <li v-for="commentaire in commentaires" :key="commentaire.id">
                {{ commentaire.name }} : {{ commentaire.body }}
            </li>
        </ul>
        <br/>
        <router-link :to="{name :'posts'}">Voir les posts</router-link>
    </div>
</template>

<style>
    
</style>