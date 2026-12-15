import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Button, Drawer, Empty, Flex, Input, Tooltip, theme } from "antd";
import { PlusOutlined, UnorderedListOutlined } from "@ant-design/icons";
import { useState } from "react";
import type { CSSProperties } from "react";
import Text from "antd/es/typography/Text";
import { TODO_TITLE_MAX_LENGTH, useTodoStore } from "@/stores";
import { TodoItem } from "./TodoItem";
import "./styles.css";

export function TodoSidebar() {
  const {
    tasks,
    open,
    setOpen,
    addTask,
    renameTask,
    toggleTask,
    removeTask,
    moveTask,
  } = useTodoStore();
  const [draft, setDraft] = useState("");
  const { token } = theme.useToken();
  const remaining = tasks.filter((task) => !task.done).length;
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const submitDraft = () => {
    if (!draft.trim()) return;
    addTask(draft);
    setDraft("");
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    moveTask(String(active.id), String(over.id));
  };

  return (
    <>
      <Tooltip title="Open todos">
        <Button
          type="text"
          shape="circle"
          aria-label="Open todos"
          icon={<UnorderedListOutlined />}
          onClick={() => setOpen(true)}
          style={{
            position: "fixed",
            right: 24,
            bottom: 76,
            zIndex: 10,
            width: 40,
            height: 40,
            fontSize: 18,
            background: token.colorBgContainer,
            boxShadow: token.boxShadowSecondary,
          }}
        />
      </Tooltip>

      <Drawer
        title="Mini Todo"
        placement="right"
        width={320}
        open={open}
        onClose={() => setOpen(false)}
        styles={{
          body: {
            display: "flex",
            flexDirection: "column",
            gap: 12,
            padding: 16,
            overflowX: "hidden",
          },
        }}
      >
        <Flex gap={8}>
          <Input
            value={draft}
            maxLength={TODO_TITLE_MAX_LENGTH}
            placeholder="Add a task"
            allowClear
            classNames={{ input: "todo-input" }}
            styles={{
              input: {
                "--todo-placeholder": token.colorTextSecondary,
              } as CSSProperties,
            }}
            onChange={(event) => setDraft(event.target.value)}
            onPressEnter={submitDraft}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            aria-label="Add task"
            disabled={!draft.trim()}
            onClick={submitDraft}
          />
        </Flex>

        {tasks.length === 0 ? (
          <Flex flex={1} align="center" justify="center">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No tasks yet"
            />
          </Flex>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={tasks.map((task) => task.id)}
              strategy={verticalListSortingStrategy}
            >
              <Flex
                vertical
                flex={1}
                gap={8}
                style={{ minHeight: 0, overflowX: "hidden", overflowY: "auto" }}
              >
                {tasks.map((task) => (
                  <TodoItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onRemove={removeTask}
                    onRename={renameTask}
                  />
                ))}
              </Flex>
            </SortableContext>
          </DndContext>
        )}

        <Text type="secondary" style={{ marginTop: "auto" }}>
          {remaining} {remaining === 1 ? "task" : "tasks"} left
        </Text>
      </Drawer>
    </>
  );
}
