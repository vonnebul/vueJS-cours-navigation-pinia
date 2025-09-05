<script setup>
import { ref, onMounted } from 'vue';

const Posts = ref([]);

onMounted(async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await response.json();
    Posts.value = data;    
});
</script>
<template>
    <div>
      <ul>
        <li v-for="post in Posts" :key="post.id">
          <router-link :to="{ name: 'post', params: { id: post.id } }">
            {{ post.title }}
          </router-link>
        </li>
      </ul>
    </div>
</template>