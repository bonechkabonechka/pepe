import { useEffect, useState } from 'react';

export const useTelegram = () => {
  const [webApp, setWebApp] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Проверяем, что мы в Telegram Web App
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();

      setWebApp(tg);
      setUser(tg.initDataUnsafe?.user);

      return () => {
        tg.close();
      };
    } else {
      // Для разработки вне Telegram создаем мок-объект
      const mockWebApp = {
        ready: () => console.log('Mock Telegram WebApp ready'),
        expand: () => console.log('Mock Telegram WebApp expand'),
        close: () => console.log('Mock Telegram WebApp close'),
        showAlert: (message) => alert(message),
        showConfirm: (message) => confirm(message),
        initDataUnsafe: {
          user: {
            id: 123456789,
            first_name: 'Test',
            last_name: 'User',
            username: 'testuser'
          }
        }
      };
      
      setWebApp(mockWebApp);
      setUser(mockWebApp.initDataUnsafe.user);
    }
  }, []);

  const onClose = () => {
    webApp?.close();
  };

  const onToggleButton = () => {
    if (webApp?.MainButton) {
      webApp.MainButton.toggle();
    }
  };

  const onShowAlert = (message) => {
    webApp?.showAlert(message);
  };

  const onShowConfirm = (message) => {
    return webApp?.showConfirm(message);
  };

  return {
    webApp,
    user,
    onClose,
    onToggleButton,
    onShowAlert,
    onShowConfirm,
  };
};
