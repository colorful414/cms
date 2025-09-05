<template>
  <div class="simple-layout">
    <header class="layout-header">
      <h2>管理系统</h2>
    </header>
    
    <main class="layout-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
console.log('SimpleLayout 组件加载')
</script>

<style scoped>
.simple-layout {
  min-height: 100vh;
  background: #f0f2f5;
}

.layout-header {
  background: white;
  padding: 0 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.layout-main {
  padding: 20px;
}
</style>