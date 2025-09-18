import { useTelegram } from './hooks/useTelegram';
import { WalletButton } from './components/WalletButton';

function App() {
  const { user, onShowAlert } = useTelegram();

  const handleShowAlert = () => {
    onShowAlert('Привет из Telegram Mini App!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
          <h1 className="text-2xl font-bold text-center mb-2">
            TON Mini App
          </h1>
          <p className="text-center text-blue-100">
            Простое приложение с интеграцией блокчейна TON
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* User Info */}
          {user && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Информация о пользователе</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p><span className="font-medium">ID:</span> {user.id}</p>
                <p><span className="font-medium">Имя:</span> {user.first_name}</p>
                {user.last_name && (
                  <p><span className="font-medium">Фамилия:</span> {user.last_name}</p>
                )}
                {user.username && (
                  <p><span className="font-medium">Username:</span> @{user.username}</p>
                )}
              </div>
            </div>
          )}

          {/* Wallet Section */}
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Подключение кошелька TON
            </h3>
            <WalletButton />
          </div>

          {/* Demo Button */}
          <div className="text-center">
            <button
              onClick={handleShowAlert}
              className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Показать уведомление
            </button>
          </div>

          {/* Features */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-3">Возможности приложения</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-center">
                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Интеграция с Telegram Web App
              </li>
              <li className="flex items-center">
                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Подключение кошелька TON
              </li>
              <li className="flex items-center">
                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Современный дизайн с Tailwind CSS
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 px-6 py-4 text-center">
          <p className="text-sm text-gray-600">
            Создано с ❤️ для Telegram Mini App
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
