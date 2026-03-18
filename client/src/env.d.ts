// Ссылка на типы из пакета @rsbuild/core для поддержки типизации в TypeScript
/// <reference types="@rsbuild/core/types" />

/**
 * Импортирует SVG файл как React компонент.
 * @requires [@rsbuild/plugin-svgr](https://npmjs.com/package/@rsbuild/plugin-svgr)
 */
// Объявление модуля для импорта SVG файлов с суффиксом ?react как React компонентов
declare module '*.svg?react' {
  // Импортируем тип React для использования в объявлении типа
  import type React from 'react';
  // Объявляем константу ReactComponent как функциональный React компонент, принимающий SVG пропсы
  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  // Экспортируем ReactComponent как экспорт по умолчанию модуля
  export default ReactComponent;
}
