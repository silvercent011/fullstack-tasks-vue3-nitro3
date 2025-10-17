<script setup lang="ts">
import { computed, onMounted, provide, ref } from "vue";
import TaskDialog from "./components/TaskDialog.vue";
import TaskList from "./components/TaskList.vue";
import { FetchTaskKey, type Task } from "./types/task";

const tasks = ref<Task[]>([]);

async function fetchTasks() {
  const response = await fetch("/api/tasks");
  if (!response.ok) {
    console.error("Falha ao buscar tarefas");
    return;
  }
  tasks.value = await response.json();
}

onMounted(() => {
  fetchTasks();
});

provide(FetchTaskKey, fetchTasks);

const pendingTasks = computed(() =>
  tasks.value.filter((task) => task.status === "pending")
);

const doingTasks = computed(() =>
  tasks.value.filter((task) => task.status === "doing")
);

const completedTasks = computed(() =>
  tasks.value.filter((task) => task.status === "completed")
);
</script>

<template>
  <main>
    <nav class="flex items-center justify-between p-6 bg-gray-100">
      <h1 class="text-2xl font-serif">Tarefas</h1>

      <TaskDialog v-slot="{ toggle }" @save="fetchTasks">
        <button
          @click="toggle"
          class="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Adicionar Tarefa
        </button>
      </TaskDialog>
    </nav>

    <div class="p-8 max-w-lg mx-auto">
      <h2 class="text-xl font-semibold mb-4">Tarefas Pendentes</h2>
      <TaskList :tasks="pendingTasks" />

      <h2 class="text-xl font-semibold my-4">Tarefas em Andamento</h2>
      <TaskList :tasks="doingTasks" />

      <h2 class="text-xl font-semibold my-4">Tarefas Concluídas</h2>
      <TaskList :tasks="completedTasks" />
    </div>
  </main>
</template>
