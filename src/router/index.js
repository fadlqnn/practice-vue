import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Users from '../pages/Users.vue'
import UserDetail from '../pages/UserDetail.vue'
import UserEdit from '../pages/UserEdit.vue'
import UserCreate from '../pages/UserCreate.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/users', component: Users },
  { path: '/user/:id', component: UserDetail },
  { path: '/edit/:id', component: UserEdit },
  { path: '/create', component: UserCreate },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})