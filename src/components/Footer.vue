<template>
  <footer class="footer">
    <div class="footer-line"></div>
    <div class="footer-content">
      <p class="footer-message">用心分享技术与思考</p>
      <p class="footer-copyright">Copyright © 2024-present 超人羊</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 32px 24px;
  text-align: center;
  position: relative;
  border-top: 1px solid rgba(0, 212, 255, 0.2);
}

.footer-line {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: 1px;
  background: linear-gradient(135deg, #00d4ff 0%, #00ff88 100%);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-message {
  font-size: 16px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.footer-copyright {
  font-size: 14px;
  color: var(--text-secondary);
  opacity: 0.8;
}
</style>
