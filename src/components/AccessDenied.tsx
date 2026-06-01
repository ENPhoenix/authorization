import React from 'react';

/**
 * Компонент-заглушка, отображаемый при отсутствии доступа
 */
const AccessDenied: React.FC = () => {
  return (
    <div>
      У вас нет прав для просмотра этого раздела.
    </div>
  );
};

export default AccessDenied;
