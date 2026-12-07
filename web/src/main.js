import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import store from './store'

import i18n from './i18n'
import { formatTime, imageURL } from './filters.js'
import App from './App.vue'
import Search from './Search.vue'
import ProgrammeList from './ProgrammeList.vue'
import Programme from './Programme.vue'
import About from './About.vue'
import Vignettes from './Vignettes.vue'

// Routing setup.
// Note: We make the router global to use it from the store.
// Is this good? :shrug: https://stackoverflow.com/a/40768840
window.router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'search',
      component: Search,
    },
    // Nested, so the Programmes menu link stays active on a programme's page
    {
      path: '/programmes',
      children: [
        {
          path: '',
          name: 'programmes',
          component: ProgrammeList,
        },
        {
          path: ':id',
          name: 'programme-details',
          component: Programme,
        },
      ],
    },
    {
      path: '/about',
      name: 'about',
      component: About,
    },
    {
      path: '/vignettes',
      name: 'vignettes',
      component: Vignettes,
    },
  ],
})

// Launch the app
const app = createApp(App)
app.config.globalProperties.$filters = { formatTime, imageURL }
app.use(window.router).use(store).use(i18n)
// Wait for the first route, so the store can read the query from the URL
window.router.isReady().then(() => app.mount('#app'))
