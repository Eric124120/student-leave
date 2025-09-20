/*
 * @Author: 黄承文 chengwen@ssc-hn.com
 * @Date: 2025-09-20 22:35:51
 * @LastEditors: 黄承文 chengwen@ssc-hn.com
 * @LastEditTime: 2025-09-20 23:46:04
 * @FilePath: /student-leave/client/src/router/index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { createRouter, createWebHistory } from 'vue-router'
import Index from '../views/index/index.vue'

const routes = [
  {
    path: '/',
    name: 'Index',
    component: Index
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
