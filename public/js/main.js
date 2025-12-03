// ============================================
// MAIN APPLICATION ENTRY POINT
// ============================================

class App {
  constructor() {
    this.modules = new Map();
    this.isInitialized = false;
    this.init();
  }

  init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeApp());
    } else {
      this.initializeApp();
    }
  }

  initializeApp() {
    if (this.isInitialized) return;

    try {
      console.log('🚀 Initializing application...');
      
      // All modules are auto-initialized in their respective files
      // This main file serves as the entry point and coordinator
      
      this.setupGlobalErrorHandling();
      this.setupPerformanceMonitoring();
      
      this.isInitialized = true;
      console.log('✅ Application initialized successfully');
      
    } catch (error) {
      console.error('❌ Application initialization failed:', error);
    }
  }

  setupGlobalErrorHandling() {
    window.addEventListener('error', (event) => {
      console.error('Global error:', event.error);
    });

    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason);
    });
  }

  setupPerformanceMonitoring() {
    // Monitor performance if available
    if ('performance' in window) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          const perfData = performance.getEntriesByType('navigation')[0];
          if (perfData) {
            console.log('📊 Page load time:', Math.round(perfData.loadEventEnd - perfData.fetchStart), 'ms');
          }
        }, 0);
      });
    }
  }

  // Method to safely destroy all modules (useful for SPA navigation)
  destroy() {
    this.modules.forEach((module, name) => {
      if (typeof module.destroy === 'function') {
        try {
          module.destroy();
          console.log(`🧹 Destroyed module: ${name}`);
        } catch (error) {
          console.error(`❌ Error destroying module ${name}:`, error);
        }
      }
    });
    
    this.modules.clear();
    this.isInitialized = false;
  }
}

// Initialize the application
const app = new App();

// Export for potential external use
window.App = app;