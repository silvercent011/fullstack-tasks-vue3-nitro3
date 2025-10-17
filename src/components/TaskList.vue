<script setup lang="ts">
import type { TaskListProps } from "../types/task";
import TaskItem from "./TaskItem.vue";

defineProps<TaskListProps>();
</script>

<template>
  <ul
    class="divide-y divide-gray-200 border border-gray-200 rounded-lg shadow-sm"
  >
    <TaskItem v-for="task in tasks" :key="task.id" :task />
  </ul>
</template>
