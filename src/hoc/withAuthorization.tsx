import React, { ComponentType } from 'react';
import AccessDenied from '../components/AccessDenied';
import { CurrentUser, WithCurrentUserProps } from '../types';

/**
 * Интерфейс пропсов для кастомного компонента fallback
 */
interface FallbackProps {
  currentUser: CurrentUser | null;
}

/**
 * Интерфейс конфигурации для HOC withAuthorization
 */
interface AuthorizationConfig {
  allowedRoles: string[];
  /**
   * Кастомный компонент для отображения при отказе в доступе.
   * Если не передан, используется компонент AccessDenied по умолчанию.
   */
  fallbackComponent?: ComponentType<FallbackProps>;
}

/**
 * HOC для контроля доступа на основе ролей пользователя
 * 
 * @param WrappedComponent - компонент, который нужно защитить
 * @param allowedRoles - массив ролей, которым разрешён доступ
 * @returns защищённый компонент
 */
export function withAuthorization<P extends object>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: string[]
): ComponentType<P & WithCurrentUserProps> {
  
  /**
   * Внутренний компонент, который выполняет проверку прав доступа
   */
  const AuthorizedComponent: ComponentType<P & WithCurrentUserProps> = (props) => {
    const { currentUser, ...restProps } = props;
    
    /**
     * Проверяет, имеет ли пользователь необходимую роль
     */
    const hasAccess = (): boolean => {
      if (!currentUser || !currentUser.roles || currentUser.roles.length === 0) {
        return false;
      }
      
      // Проверяем, есть ли у пользователя хотя бы одна из разрешённых ролей
      return currentUser.roles.some((role) => allowedRoles.includes(role));
    };
    
    if (hasAccess()) {
      // Если доступ разрешён, рендерим оборачиваемый компонент со всеми пропсами
      return <WrappedComponent {...(restProps as P)} />;
    }
    
    // Если доступ запрещён, показываем заглушку
    return <AccessDenied />;
  };
  
  // Добавляем отображаемое имя для отладки
  const displayName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
  AuthorizedComponent.displayName = `withAuthorization(${displayName})`;
  
  return AuthorizedComponent;
}

export default withAuthorization;
