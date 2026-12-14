import {X} from "lucide-react";

type DialogHeaderProps = {
  id?: string;
  title: string;
  closeLabel: string;
};

export function DialogHeader({id, title, closeLabel}: DialogHeaderProps) {
  return (
    <form className="dialog-header" method="dialog">
      <h2 id={id}>{title}</h2>
      <button type="submit" className="dialog-close" aria-label={closeLabel}>
        <X size={22} aria-hidden="true" />
      </button>
    </form>
  );
}
