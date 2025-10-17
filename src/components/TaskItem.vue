<script setup lang="ts">
import { inject } from "vue";
import { FetchTaskKey, type TaskItemProps } from "../types/task";

const props = defineProps<TaskItemProps>();

const fetchTasks = inject(FetchTaskKey, () => {});

async function updateTaskStatus() {
  const response = await fetch(`/api/tasks/${props.task.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status: props.task.status }),
  });

  if (!response.ok) {
    console.error("Falha ao atualizar o status da tarefa");
    return;
  }

  fetchTasks();
}

const statusOptions = [
  { label: "Pendente", value: "pending" },
  { label: "Fazendo", value: "doing" },
  { label: "Concluído", value: "completed" },
];
</script>

<template>
  <li class="p-4 flex flex-col">
    <h2 class="text-lg font-semibold">{{ task.title }}</h2>
    <select
      v-model="task.status"
      class="mt-2 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      @change="updateTaskStatus"
    >
      <option
        v-for="option in statusOptions"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </li>
</template>
