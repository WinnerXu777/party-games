// The last sentence of a player's own story, for the last page (docs/manor-horror/last-lines.md). task: view.task, or null for somebody who only watched.
export const lastLine = (t, task) => (task ? t(task.story ? 'last_' + task.story + (task.done ? '' : '_no') : 'last_none') : '');
