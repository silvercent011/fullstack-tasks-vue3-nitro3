import { defineComponent, h, ref } from "vue";

export const useDialog = () => {
  const _dialog = ref<HTMLDialogElement | null>(null);

  function open() {
    _dialog.value!.showModal();
  }

  function close() {
    _dialog.value!.close();
  }

  function toggle() {
    if (_dialog.value!.open) {
      close();
    } else {
      open();
    }
  }

  const component = defineComponent({
    setup(_, { slots }) {
      return () =>
        h(
          "dialog",
          {
            ref: _dialog,
            class:
              "backdrop:bg-black/50 backdrop:backdrop-blur-sm bg-transparent open:h-dvh open:w-full p-0 m-0 border-0 open:flex open:items-center open:justify-center",
          },
          h("div", slots.default && slots.default())
        );
    },
  });

  return { component, toggle };
};
