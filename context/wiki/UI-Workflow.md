# UI Workflow

## Общий протокол

**Статус: частично реализован в Storm Admin, dirty-ветка подтверждена отдельным экспериментом.**

```text
DOM event
→ JS invokes a Wasm command
→ Arena changes state
→ JS synchronizes the view
```

## Навигация

**Работает в Storm Admin.**

```text
click topology link
→ read data-topology-id
→ change_root_page(topologyId)
→ get_active_page_root()
→ routeToPage(root)
→ choose renderer
→ replace #workspace contents
```

Начальная загрузка, переход к topology page и возврат к списку используют один активный root. Выбор main page через `default` пока является временным решением.

## Локальное обновление

**Работает в `src/experiments/dom-bindings`; ещё не завершено в Storm Admin.**

```text
DOM event
→ Wasm mutation
→ mark_dirty(nodeId)
→ JS reads dirty IDs
→ nodeToDomMap.get(nodeId)
→ patch concrete DOM element
→ clear dirty list
```

## Границы ответственности

- Arena хранит состояние, граф, active root и dirty IDs.
- Controller переводит DOM-событие в команду Wasm.
- Router интерпретирует страницу по активному корню.
- Renderer клонирует шаблон и материализует данные.
- Bindings связывает `nodeId` с DOM-элементом.
- Dirty Patcher обновляет связанные элементы.

Подробности первого архитектурного подхода: [[UI framework: первый подход|UI_FRAMEWORK_WORKFLOW_FIRST_APPROACH]]. Точный dirty-контракт: [[DOM binding и dirty protocol|DOM_BINDING_DIRTY_PROTOCOL]].
