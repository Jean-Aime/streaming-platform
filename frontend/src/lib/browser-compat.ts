/**
 * Browser Compatibility Utilities
 * Ensures cross-browser support for all features
 */

export const BrowserCompat = {
  /**
   * Check if browser supports specific features
   */
  supports: {
    webp: () => {
      const canvas = document.createElement('canvas');
      return canvas.toDataURL('image/webp').indexOf('image/webp') === 5;
    },
    
    intersectionObserver: () => {
      return 'IntersectionObserver' in window;
    },
    
    serviceWorker: () => {
      return 'serviceWorker' in navigator;
    },
    
    localStorage: () => {
      try {
        const test = '__test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
      } catch {
        return false;
      }
    },
    
    mediaSession: () => {
      return 'mediaSession' in navigator;
    },
    
    fullscreen: () => {
      return document.fullscreenEnabled || 
             (document as any).webkitFullscreenEnabled ||
             (document as any).mozFullScreenEnabled ||
             (document as any).msFullscreenEnabled;
    },

    videoHls: () => {
      const video = document.createElement('video');
      return video.canPlayType('application/vnd.apple.mpegurl') !== '';
    },

    videoDash: () => {
      const video = document.createElement('video');
      return video.canPlayType('application/dash+xml') !== '';
    },
  },

  /**
   * Get browser information
   */
  getBrowserInfo: () => {
    const ua = navigator.userAgent;
    let browser = 'Unknown';
    let version = 'Unknown';

    if (ua.indexOf('Firefox') > -1) {
      browser = 'Firefox';
      version = ua.split('Firefox/')[1];
    } else if (ua.indexOf('Chrome') > -1) {
      browser = 'Chrome';
      version = ua.split('Chrome/')[1].split(' ')[0];
    } else if (ua.indexOf('Safari') > -1) {
      browser = 'Safari';
      version = ua.split('Version/')[1].split(' ')[0];
    } else if (ua.indexOf('Edge') > -1) {
      browser = 'Edge';
      version = ua.split('Edge/')[1];
    }

    return { browser, version };
  },

  /**
   * Get device type
   */
  getDeviceType: () => {
    const ua = navigator.userAgent;
    if (/mobile/i.test(ua)) return 'mobile';
    if (/tablet/i.test(ua)) return 'tablet';
    return 'desktop';
  },

  /**
   * Check if device is touch-enabled
   */
  isTouchDevice: () => {
    return (
      ('ontouchstart' in window) ||
      (navigator.maxTouchPoints > 0) ||
      ((navigator as any).msMaxTouchPoints > 0)
    );
  },

  /**
   * Get connection speed
   */
  getConnectionSpeed: async (): Promise<'slow' | 'fast' | 'unknown'> => {
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      if (connection.effectiveType) {
        const type = connection.effectiveType;
        if (type === '4g') return 'fast';
        if (type === '3g' || type === '2g') return 'slow';
      }
    }
    return 'unknown';
  },

  /**
   * Polyfill for fullscreen API
   */
  requestFullscreen: (element: HTMLElement) => {
    if (element.requestFullscreen) {
      return element.requestFullscreen();
    } else if ((element as any).webkitRequestFullscreen) {
      return (element as any).webkitRequestFullscreen();
    } else if ((element as any).mozRequestFullScreen) {
      return (element as any).mozRequestFullScreen();
    } else if ((element as any).msRequestFullscreen) {
      return (element as any).msRequestFullscreen();
    }
    return Promise.reject(new Error('Fullscreen not supported'));
  },

  /**
   * Polyfill for exit fullscreen
   */
  exitFullscreen: () => {
    if (document.exitFullscreen) {
      return document.exitFullscreen();
    } else if ((document as any).webkitExitFullscreen) {
      return (document as any).webkitExitFullscreen();
    } else if ((document as any).mozCancelFullScreen) {
      return (document as any).mozCancelFullScreen();
    } else if ((document as any).msExitFullscreen) {
      return (document as any).msExitFullscreen();
    }
    return Promise.reject(new Error('Exit fullscreen not supported'));
  },

  /**
   * Check if in fullscreen mode
   */
  isFullscreen: () => {
    return !!(
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).mozFullScreenElement ||
      (document as any).msFullscreenElement
    );
  },

  /**
   * Get supported video formats
   */
  getSupportedVideoFormats: () => {
    const video = document.createElement('video');
    const formats = {
      h264: video.canPlayType('video/mp4; codecs="avc1.42E01E"') !== '',
      vp9: video.canPlayType('video/webm; codecs="vp9"') !== '',
      h265: video.canPlayType('video/mp4; codecs="hev1.1.6.L93.B0"') !== '',
      av1: video.canPlayType('video/mp4; codecs="av01.0.08M.08"') !== '',
    };
    return formats;
  },
};

/**
 * Initialize browser compatibility features
 */
export function initializeBrowserCompat() {
  // Add touch class to body if touch device
  if (BrowserCompat.isTouchDevice()) {
    document.body.classList.add('touch-device');
  } else {
    document.body.classList.add('no-touch-device');
  }

  // Add device type class
  const deviceType = BrowserCompat.getDeviceType();
  document.body.classList.add(`device-${deviceType}`);

  // Add browser class
  const { browser } = BrowserCompat.getBrowserInfo();
  document.body.classList.add(`browser-${browser.toLowerCase()}`);
}
