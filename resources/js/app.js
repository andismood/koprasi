import './bootstrap';
import 'admin-lte/dist/js/adminlte.min.js'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createApp, h } from 'vue'
import { createInertiaApp, Head } from '@inertiajs/vue3'


createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.vue', { eager: true })
    return pages[`./Pages/${name}.vue`]
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .component('Head', Head)
      .use(plugin)
      .mount(el)
  },
})
