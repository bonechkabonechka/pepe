import { useState, useEffect } from 'react';

export const useTonConnect = () => {
  const [wallet, setWallet] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Проверяем наличие TonConnect в глобальной области
    if (window.TonConnect) {
      // Здесь будет реальная инициализация TonConnect
      console.log('TonConnect доступен');
    } else {
      console.log('TonConnect недоступен - используем мок');
    }
  }, []);

  const connectWallet = async () => {
    setIsLoading(true);
    
    try {
      // Симуляция подключения кошелька
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockWallet = {
        account: {
          address: 'EQD0vdSA_NedR9uvnh89VjS74x5P7BI5cF2XH5uFJXxzcQyl'
        }
      };
      
      setWallet(mockWallet);
      setIsConnected(true);
      return mockWallet;
    } catch (error) {
      console.error('Ошибка подключения кошелька:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = async () => {
    try {
      setWallet(null);
      setIsConnected(false);
    } catch (error) {
      console.error('Ошибка отключения кошелька:', error);
    }
  };

  const sendTransaction = async (transaction) => {
    if (!isConnected) {
      throw new Error('Кошелек не подключен');
    }

    try {
      // Симуляция отправки транзакции
      console.log('Отправка транзакции:', transaction);
      return { success: true };
    } catch (error) {
      console.error('Ошибка отправки транзакции:', error);
      throw error;
    }
  };

  return {
    wallet,
    isConnected,
    isLoading,
    connectWallet,
    disconnectWallet,
    sendTransaction,
  };
};
