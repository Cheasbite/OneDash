// plugins/sweetalert.client.ts
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css';

export default defineNuxtPlugin((nuxtApp) => {
  // Makes $swal available globally via `useNuxtApp().$swal`
  nuxtApp.provide('swal', Swal)
})
