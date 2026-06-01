import React, { useState } from 'react';
import { withAuthorization } from './hoc/withAuthorization';
import AdminPanel from './components/AdminPanel';
import { CurrentUser } from './types';

/**
 * Пример компонента UserPanel для обычных пользователей
 */
const UserPanel: React.FC = () => {
  return (
    <div>
      Панель пользователя
    </div>
  );
};

// Создаём защищённые компоненты с помощью HOC
const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin']);
const UserPanelWithAuth = withAuthorization(UserPanel, ['user', 'admin']);

const App: React.FC = () => {
  // Состояние для примера пользователя
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>({
    roles: ['user']
  });

return (
    <div>
      
      <div>
        <h2>Выберите пользователя:</h2>
        <button onClick={() => setCurrentUser({ roles: ['user'] })}>
          Пользователь (user)
        </button>
        <button onClick={() => setCurrentUser({ roles: ['admin'] })}>
          Администратор (admin)
        </button>
        <button onClick={() => setCurrentUser(null)}>
          Не авторизован
        </button>
      </div>

      <div>
        <h2>Текущий пользователь: {currentUser ? currentUser.roles.join(', ') : 'не авторизован'}</h2>
      </div>

      <div>
        <h3>Защищённая админская панель (требуется роль admin):</h3>
        <AdminPanelWithAuth currentUser={currentUser} />
      </div>

      <div>
        <h3>Защищённая панель пользователя (требуется роль user или admin):</h3>
        <UserPanelWithAuth currentUser={currentUser} />
      </div>
    </div>
  );
};

export default App;
