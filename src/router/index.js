import {createRouter, createWebHistory} from 'vue-router'
import FirstPage from '../pages/FirstPage.vue'
import Posts from '../pages/posts/Posts.vue'
import Post from '../pages/posts/LePost.vue'
import Commentaires from '../pages/commentaires/Commentaires.vue'
// listes de nos routes
const routes = [
    {path: '/', name:'home', component: FirstPage},
    {
        path: '/posts', 
        children: [
            {
                path: 'all',
                name: 'posts',
                component: Posts,
            },
             {
                path: ':id',
                name: 'post',
                component: Post,
                props: true,
                children:[
                {
                    path: 'commentaires',
                    name: 'commentaires',
                    component: Commentaires,
                    props: true,
                }
                ]
            },
            
        ]
    }
]
    
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router;