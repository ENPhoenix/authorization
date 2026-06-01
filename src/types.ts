/**
 * Интерфейс для текущего пользователя
 */
export interface CurrentUser {
  roles: string[];
}

/**
 * Интерфейс пропсов для компонента с информацией о пользователе
 */
export interface WithCurrentUserProps {
  currentUser: CurrentUser | null;
}

/**
 * Интерфейс пропсов, которые ожидает HOC
 * Generic T - тип пропсов оборачиваемого компонента
 */
export interface WithAuthorizationProps<T extends object = object> {
  currentUser: CurrentUser | null;
  wrappedComponentProps?: T;
}
