import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button, Checkbox, Flex, Input, theme } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  HolderOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import Text from "antd/es/typography/Text";
import { TODO_TITLE_MAX_LENGTH, type TodoTask } from "@/stores";

interface TodoItemProps {
  task: TodoTask;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export function TodoItem({
  task,
  onToggle,
  onRemove,
  onRename,
}: TodoItemProps) {
  const { token } = theme.useToken();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.title);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const startEdit = () => {
    setValue(task.title);
    setEditing(true);
  };

  const saveEdit = () => {
    onRename(task.id, value);
    setEditing(false);
  };

  const cancelEdit = () => {
    setValue(task.title);
    setEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === "Enter") {
      event.preventDefault();
      saveEdit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelEdit();
    }
  };

  return (
    <Flex
      ref={setNodeRef}
      data-task-id={task.id}
      align="center"
      gap={8}
      {...attributes}
      {...listeners}
      aria-label={`Reorder ${task.title}`}
      style={{
        position: "relative",
        zIndex: isDragging ? 1 : 0,
        transform: CSS.Transform.toString(transform),
        transition,
        padding: "8px 8px 8px 4px",
        borderRadius: token.borderRadiusSM,
        background: token.colorBgContainer,
        boxShadow: isDragging ? token.boxShadowSecondary : undefined,
        opacity: isDragging ? 0.85 : 1,
        cursor: isDragging ? "grabbing" : "grab",
        touchAction: "none",
      }}
    >
      <HolderOutlined
        aria-hidden
        style={{ color: token.colorTextQuaternary, cursor: "inherit" }}
      />
      <Checkbox
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark ${task.title} as ${task.done ? "not done" : "done"}`}
      />
      {editing ? (
        <Input
          autoFocus
          size="small"
          value={value}
          maxLength={TODO_TITLE_MAX_LENGTH}
          aria-label={`Edit ${task.title}`}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          onPointerDown={(event) => event.stopPropagation()}
          onBlur={saveEdit}
          style={{ flex: 1, minWidth: 0 }}
        />
      ) : (
        <Text
          delete={task.done}
          style={{
            flex: 1,
            minWidth: 0,
            wordBreak: "break-word",
            color: task.done ? token.colorTextTertiary : undefined,
          }}
        >
          {task.title}
        </Text>
      )}
      <Button
        type="text"
        size="small"
        icon={<EditOutlined />}
        aria-label={`Edit ${task.title}`}
        disabled={editing}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={startEdit}
      />
      <Button
        type="text"
        size="small"
        danger
        icon={<DeleteOutlined />}
        aria-label={`Remove ${task.title}`}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={() => onRemove(task.id)}
      />
    </Flex>
  );
}
