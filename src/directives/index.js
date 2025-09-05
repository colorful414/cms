// src/directives/index.js
import permission from './permission'

export default {
  install(app) {
    app.directive('permission', permission)
  }
}