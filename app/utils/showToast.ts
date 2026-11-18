import { toast } from "@/components/ui/toast";

interface IShowToast {
  title: string | null;
  description?: string | null;
  type?: "success" | "error" | "warning" | "info" | undefined;
  priority?: "high" | "low" | undefined;
}

function showToast({ title, description, type, priority }: IShowToast) {
  const id = toast.add({
    title: title,
    type: type,
    priority: priority,
    description: description,
    actionProps: {
      children: "Undo",
      onClick() {
        toast.close(id);
      },
    },
  });
}

export default showToast;
