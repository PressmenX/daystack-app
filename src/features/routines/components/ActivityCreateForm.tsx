import { Plus } from 'lucide-react';
import Placeholder from '@tiptap/extension-placeholder';
import StarterKit from '@tiptap/starter-kit';
import { EditorContent, useEditor } from '@tiptap/react';
import { useLayoutEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { MAX_ACTIVITY_NAME_LENGTH } from '../../../constants/appConstants';
import type { ActivityFormValues } from '../routine.types';
import { parseTasks } from '../routineUtils';
import { TaskTimeHighlight } from '../TaskTimeHighlight';

const MAX_EDITOR_HEIGHT = 160;

interface ActivityCreateFormProps {
  isSubmitting: boolean;
  onSubmit: (values: ActivityFormValues[]) => Promise<boolean>;
}

export function ActivityCreateForm({
  isSubmitting,
  onSubmit,
}: ActivityCreateFormProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const submitTasksRef = useRef<() => void>(() => {});
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'Tulis tugas...' }),
      TaskTimeHighlight,
    ],
    content: '',
    editorProps: {
      attributes: {
        'aria-label': 'Tugas baru',
        'aria-multiline': 'true',
        class:
          'min-h-12 max-h-40 w-full overflow-y-hidden break-words px-3 py-3 font-body text-sm leading-6 text-content outline-none [&_p]:m-0 [&_ul]:my-0 [&_ul]:list-disc [&_ul]:pl-4 [&_li]:my-0 [&_li>p]:m-0 [&_p.is-editor-empty:first-child::before]:pointer-events-none [&_p.is-editor-empty:first-child::before]:float-left [&_p.is-editor-empty:first-child::before]:h-0 [&_p.is-editor-empty:first-child::before]:text-content-muted [&_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]',
      },
      handleKeyDown: (view, event) => {
        if (event.key !== 'Enter' || event.shiftKey) {
          return false;
        }

        const { $from } = view.state.selection;
        const isInsideBulletList = Array.from(
          { length: $from.depth + 1 },
          (_, depth) => $from.node(depth).type.name,
        ).includes('bulletList');
        if (isInsideBulletList) {
          return false;
        }

        event.preventDefault();
        submitTasksRef.current();
        return true;
      },
    },
    onUpdate: ({ editor: updatedEditor }) => {
      setValue(updatedEditor.getText({ blockSeparator: '\n' }));
      setError('');
    },
  });

  useLayoutEffect(() => {
    if (!editor) {
      return;
    }
    const editorElement = editor.view.dom as HTMLElement;
    editorElement.style.height = 'auto';
    const height = Math.min(editorElement.scrollHeight, MAX_EDITOR_HEIGHT);
    editorElement.style.height = `${height}px`;
    editorElement.style.overflowY = editorElement.scrollHeight > MAX_EDITOR_HEIGHT
      ? 'auto'
      : 'hidden';
  }, [editor, value]);

  async function submitTasks(): Promise<void> {
    if (isSubmitting) {
      return;
    }
    const tasks = parseTasks(value);
    if (tasks.length === 0) {
      return;
    }
    if (tasks.some((task) => task.title.length > MAX_ACTIVITY_NAME_LENGTH)) {
      setError(`Judul tugas maksimal ${MAX_ACTIVITY_NAME_LENGTH} karakter.`);
      return;
    }

    const values: ActivityFormValues[] = tasks.map((task) => ({
      name: task.title,
      start_time: task.time ?? '',
    }));
    const saved = await onSubmit(values);
    if (saved) {
      editor?.commands.clearContent();
      editor?.commands.focus();
    }
  }

  submitTasksRef.current = () => {
    void submitTasks();
  };

  function handleFormSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    void submitTasks();
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="w-full"
    >
      <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface px-2 py-2 shadow-lg transition-colors focus-within:border-brand">
        <div className="relative min-w-0 flex-1">
          <EditorContent editor={editor} />
        </div>
        <button
          type="submit"
          disabled={isSubmitting || parseTasks(value).length === 0}
          aria-label="Tambah tugas"
          title="Tambah tugas"
          className="mb-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral text-neutral-content transition-colors hover:bg-neutral focus-visible:outline-2 focus-visible:outline-neutral disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isSubmitting ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <Plus aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>
      {error ? <p className="mt-2 px-2 text-xs font-medium text-danger">{error}</p> : null}
    </form>
  );
}
