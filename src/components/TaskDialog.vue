<script setup lang="ts">
import { ref } from "vue";
import { useDialog } from "../composables/useDialog";
import type { TaskDialogEmits } from "../types/task";

const { component: Dialog, toggle } = useDialog();

const emit = defineEmits<TaskDialogEmits>();

const title = ref("");

async function handleSave() {
  if (title.value.trim() === "") return;

  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: title.value }),
  });

  if (!response.ok) {
    console.error("Falha ao salvar a tarefa");
    return;
  }

  emit("save", title.value);
  title.value = "";
  toggle();
}
</script>

<template>
  <slot :toggle />
  <Dialog>
    <form
      class="flex flex-col gap-4 p-6 min-w-lg rounded-lg max-w-xl w-full bg-white shadow-lg"
      @submit.prevent="handleSave"
    >
      <label for="title" class="text-lg font-semibold text-gray-800"
        >Tarefa</label
      >
      <input
        v-model="title"
        placeholder="Comprar pão"
        class="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <div class="flex justify-end gap-2">
        <button
          type="submit"
          class="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
        >
          Salvar
        </button>
      </div>
    </form>
  </Dialog>
</template>
