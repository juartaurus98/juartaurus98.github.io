import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../views/HomeView.vue') },
  { path: '/projects', component: () => import('../views/ProjectsView.vue') },
  { path: '/posts', component: () => import('../views/PostsView.vue') },
  { path: '/posts/:slug', component: () => import('../views/PostView.vue') },
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
