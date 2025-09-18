import { useTonConnect } from '../hooks/useTonConnect';

export const WalletButton = () => {
  const { 
    wallet, 
    isConnected, 
    isLoading, 
    connectWallet, 
    disconnectWallet 
  } = useTonConnect();

  const handleConnect = async () => {
    try {
      await connectWallet();
    } catch (error) {
      console.error('Не удалось подключить кошелек:', error);
      alert('Ошибка подключения кошелька. Проверьте консоль для подробностей.');
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnectWallet();
    } catch (error) {
      console.error('Не удалось отключить кошелек:', error);
    }
  };

  if (isConnected && wallet) {
    return (
      <div className="flex flex-col items-center space-y-4">
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
          <p className="font-semibold">Кошелек подключен!</p>
          <p className="text-sm">Адрес: {wallet.account.address.slice(0, 6)}...{wallet.account.address.slice(-6)}</p>
        </div>
        <button
          onClick={handleDisconnect}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Отключить кошелек
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isLoading}
      className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
    >
      {isLoading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          <span>Подключение...</span>
        </>
      ) : (
        <>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a2 2 0 114 0 2 2 0 01-4 0zm8 0a2 2 0 114 0 2 2 0 01-4 0z" clipRule="evenodd" />
          </svg>
          <span>Подключить кошелек TON</span>
        </>
      )}
    </button>
  );
};
